using Microsoft.EntityFrameworkCore;
using GorevTakibiSistemi.Core; // personel sınıfını tanıması için

namespace GorevTakibiSistemi    .DataAccess;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {

    }
    public DbSet<Gorev> Gorevler { get; set;}  // EF core a personel sınıfına bakarak veritabanında personeller adına bir tablo olustur

}
