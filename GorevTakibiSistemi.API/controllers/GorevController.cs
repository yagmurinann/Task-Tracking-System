using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GorevTakibiSistemi.DataAccess;
using GorevTakibiSistemi.Core;

namespace GorevTakibiSistemi.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GorevController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Dependency Injection ile veritabanı nesnemizi içeri alıyoruz
        public GorevController(AppDbContext context)
        {
            _context = context;
        }

        // 1. READ: Tüm görevleri listeleme (GET: api/Gorev)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Gorev>>> GetGorevler()
        {
            // Görevleri oluşturma tarihine göre tersten sıralayarak getiriyoruz (En yeni en üstte)
            return await _context.Gorevler
                                 .OrderByDescending(g => g.OlusturmaTarihi)
                                 .ToListAsync();
        }

        // 2. CREATE: Yeni görev ekleme (POST: api/Gorev)
        [HttpPost]
        public async Task<ActionResult<Gorev>> PostGorev(Gorev gorev)
        {
            // Yeni eklenen görevin varsayılan değerlerini sağlama alıyoruz
            gorev.Durum = "Todo"; 
            gorev.OlusturmaTarihi = DateTime.Now;

            _context.Gorevler.Add(gorev);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetGorevler), new { id = gorev.Id }, gorev);
        }

        // 3. UPDATE: Görevin durumunu veya içeriğini güncelleme (PUT: api/Gorev/{id})
        [HttpPut("{id}")]
        public async Task<IActionResult> PutGorev(int id, Gorev guncelGorev)
        {
            if (id != guncelGorev.Id)
            {
                return BadRequest("ID uyuşmazlığı var.");
            }

            // Veritabanındaki orijinal görevi buluyoruz
            var mevcutGorev = await _context.Gorevler.FindAsync(id);
            if (mevcutGorev == null)
            {
                return NotFound("Güncellenmek istenen görev bulunamadı.");
            }

            // Sadece değişen alanları güncelliyoruz
            mevcutGorev.baslik = guncelGorev.baslik;
            mevcutGorev.aciklama = guncelGorev.aciklama;
            mevcutGorev.Durum = guncelGorev.Durum; // Todo, InProgress, Done geçişleri için
            mevcutGorev.Oncelik = guncelGorev.Oncelik;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!GorevVarMi(id)) return NotFound();
                else throw;
            }

            return NoContent(); // Başarılı güncelleme durumunda standart HTTP 204 döner
        }

        // 4. DELETE: Görevi sistemden tamamen silme (DELETE: api/Gorev/{id})
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteGorev(int id)
        {
            var gorev = await _context.Gorevler.FindAsync(id);
            if (gorev == null)
            {
                return NotFound("Silinmek istenen görev bulunamadı.");
            }

            _context.Gorevler.Remove(gorev);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool GorevVarMi(int id)
        {
            return _context.Gorevler.Any(e => e.Id == id);
        }
    }
}