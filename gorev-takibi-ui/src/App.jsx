import { useState, useEffect } from 'react'

function App() {
  const [gorevler, setGorevler] = useState([]);
  const [yeniBaslik, setYeniBaslik] = useState("");
  const [yeniAciklama, setYeniAciklama] = useState("");
  const [yeniOncelik, setYeniOncelik] = useState("Orta");

  
  const API_URL = 'http://localhost:5225/api/Gorev';

  // Sayfa ilk açıldığında verileri veritabanından çekmek için tetikliyoruz
  useEffect(() => {
    gorevleriGetir();
  }, []);

  // 1. READ: Tüm görevleri backend'den çekme
  const gorevleriGetir = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setGorevler(data); // Gelen gerçek verileri ekrana yansıtması için state'e atıyoruz
      }
    } catch (error) {
      console.error("Görevler yüklenirken hata oluştu:", error);
    }
  };

  // 2. CREATE: Yeni görevi veritabanına kaydetme
  const gorevEkle = async (e) => {
    e.preventDefault();
    if (!yeniBaslik.trim()) return;

    const yeniGorev = {
      baslik: yeniBaslik,
      aciklama: yeniAciklama,
      oncelik: yeniOncelik,
      durum: "Todo" // Yeni görev her zaman 'Yapılacaklar' olarak başlar
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(yeniGorev)
      });

      if (response.ok) {
        setYeniBaslik("");
        setYeniAciklama("");
        setYeniOncelik("Orta");
        gorevleriGetir(); // Veritabanı güncellendiği için listeyi yeniden çekiyoruz
      }
    } catch (error) {
      console.error("Görev eklenirken hata oluştu:", error);
    }
  };

  // 3. UPDATE: Görevin durumunu (Todo -> InProgress -> Done) güncelleme
  const durumGuncelle = async (gorev, yeniDurum) => {
    const guncelGorev = { ...gorev, durum: yeniDurum };

    try {
      const response = await fetch(`${API_URL}/${gorev.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guncelGorev)
      });

      if (response.ok) {
        gorevleriGetir(); // Listeyi yenile ve istatistikleri güncelle
      }
    } catch (error) {
      console.error("Durum güncellenirken hata oluştu:", error);
    }
  };

  // 4. DELETE: Görevi veritabanından tamamen silme
  const gorevSil = async (id) => {
    if (!window.confirm("Bu görevi silmek istediğinize emin misiniz?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        gorevleriGetir(); // Silme işleminden sonra listeyi tazele
      }
    } catch (error) {
      console.error("Görev silinirken hata oluştu:", error);
    }
  };

  // 📊 DİNAMİK İSTATİSTİK HESAPLAMALARI (State değiştikçe otomatik hesaplanır)
  const toplamGorev = gorevler.length;
  const tamamlananlar = gorevler.filter(g => g.durum === "Done").length;
  const devamEdenler = gorevler.filter(g => g.durum === "InProgress").length;

  return (
    <div className="bg-slate-50 min-h-screen p-8 text-slate-800 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* BAŞLIK */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-indigo-600">🚀 Görev Yönetimi Sistemi</h1>
          <p className="text-slate-500 mt-2">Katmanlı Mimari & Tailwind v4 Projesi</p>
        </div>

        {/* 📊 DASHBOARD PANELİ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-400 uppercase">Toplam Görev</p>
              <h3 className="text-3xl font-bold mt-1 text-slate-700">{toplamGorev}</h3>
            </div>
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl text-xl">📋</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-400 uppercase">Devam Edenler</p>
              <h3 className="text-3xl font-bold mt-1 text-amber-600">{devamEdenler}</h3>
            </div>
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl text-xl">⏳</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-400 uppercase">Tamamlananlar</p>
              <h3 className="text-3xl font-bold mt-1 text-emerald-600">{tamamlananlar}</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl text-xl">✅</div>
          </div>
        </div>

        {/* ANA İÇERİK */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* SOL: FORM */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit">
            <h3 className="text-xl font-bold text-slate-700 mb-4">Yeni Görev Tanımla</h3>
            <form onSubmit={gorevEkle} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Başlık</label>
                <input 
                  type="text" 
                  value={yeniBaslik}
                  onChange={(e) => setYeniBaslik(e.target.value)}
                  placeholder="Örn: Rapor hazırlanacak..." 
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Açıklama</label>
                <textarea 
                  value={yeniAciklama}
                  onChange={(e) => setYeniAciklama(e.target.value)}
                  placeholder="Detayları buraya girin..." 
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 h-24 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase block mb-1">Öncelik</label>
                <select 
                  value={yeniOncelik}
                  onChange={(e) => setYeniOncelik(e.target.value)}
                  className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  <option value="Dusuk">🟢 Düşük Öncelikli</option>
                  <option value="Orta">🟡 Orta Öncelikli</option>
                  <option value="Yuksek">🔴 Yüksek Öncelikli</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold p-3 rounded-xl transition-colors shadow-sm cursor-pointer mt-2">
                Sisteme Kaydet
              </button>
            </form>
          </div>

          {/* SAĞ: LİSTE */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold text-slate-700">Aktif Görev Havuzu</h3>
            
            {gorevler.length === 0 && (
              <div className="bg-white p-8 text-center rounded-2xl border border-dashed border-slate-200 text-slate-400">
                Henüz sisteme tanımlı bir görev bulunmuyor. Sol taraftan ilk görevi ekleyin!
              </div>
            )}

            <div className="space-y-3">
              {gorevler.map((gorev) => (
                <div key={gorev.id} className="p-5 bg-white rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-indigo-100 transition-all">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className={`font-bold transition-colors ${gorev.durum === 'Done' ? 'line-through text-slate-400' : 'text-slate-700 group-hover:text-indigo-600'}`}>{gorev.baslik}</h4>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        gorev.oncelik === 'Yuksek' ? 'bg-red-50 text-red-600' :
                        gorev.oncelik === 'Orta' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'
                      }`}>
                        {gorev.oncelik}
                      </span>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-lg border ${
                        gorev.durum === 'Done' ? 'bg-emerald-100 border-emerald-200 text-emerald-800' :
                        gorev.durum === 'InProgress' ? 'bg-amber-100 border-amber-200 text-amber-800' : 'bg-slate-100 border-slate-200 text-slate-600'
                      }`}>
                        {gorev.durum}
                      </span>
                    </div>
                    <p className={`text-sm ${gorev.durum === 'Done' ? 'line-through text-slate-400' : 'text-slate-500'}`}>{gorev.aciklama}</p>
                  </div>

                  {/* KÖPRÜ BUTONLARI */}
                  <div className="flex items-center gap-2 self-end md:self-center">
                    {gorev.durum !== 'InProgress' && gorev.durum !== 'Done' && (
                      <button onClick={() => durumGuncelle(gorev, 'InProgress')} className="text-xs bg-slate-50 hover:bg-amber-50 text-slate-600 hover:text-amber-600 font-medium px-3 py-2 rounded-lg transition-colors border border-slate-100 cursor-pointer">
                        ⏳ Çalıştır
                      </button>
                    )}
                    {gorev.durum !== 'Done' && (
                      <button onClick={() => durumGuncelle(gorev, 'Done')} className="text-xs bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 font-medium px-3 py-2 rounded-lg transition-colors border border-slate-100 cursor-pointer">
                        ✅ Tamamla
                      </button>
                    )}
                    <button onClick={() => gorevSil(gorev.id)} className="text-xs bg-red-50 hover:bg-red-100 text-red-600 font-medium p-2 rounded-lg transition-colors cursor-pointer">
                      🗑️ Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default App