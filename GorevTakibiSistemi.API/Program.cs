using Microsoft.EntityFrameworkCore;
using GorevTakibiSistemi.DataAccess;

var builder = WebApplication.CreateBuilder(args);

// 1. BAĞIMLILIKLARIN SERVİSLERE EKLENMESİ (Dependency Injection Container)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddControllers(); 

// SQLite Veritabanı Bağlantısı
builder.Services.AddDbContext<AppDbContext>(options => 
    options.UseSqlite("Data Source=gorevler.db"));

// CORS Sınır Kapısı Politikası Tanımlama
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:5173") // İzin verilen dış kaynak: React UI
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// 2. HTTP İSTEK ATLAYIŞI/MİMARİSİ (Middleware Pipeline)
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// CORS kuralını yönlendirmelerden ve controller eşleşmesinden önce aktif ediyoruz
app.UseCors("ReactPolicy");

app.MapControllers();

app.Run();