# Task Tracking System (Görev Takip Sistemi)

Bu proje, modern bir web uygulamasının **Frontend (React)** ve **Backend (.NET API)** katmanlarının katmanlı mimari prensiplerine uygun olarak entegrasyonunu ve full-stack CRUD operasyonlarını göstermek amacıyla geliştirilmiş bir Görev Takip uygulamasıdır. 

Proje geliştirilirken çapraz kökenli kaynak paylaşımı (CORS) politikaları, yerel ağ HTTP yönlendirmeleri ve bağımlılık izolasyonları endüstri standartlarına uygun şekilde yapılandırılmıştır.

---

## 🏗️ Mimari ve Teknolojik Altyapı

### Backend (API Katmanı)
- **Framework:** .NET 8 Web API
- **Veri Erişim Katmanı (ORM):** Entity Framework Core (Katmanlı Mimari Yapısı)
- **Veritabanı:** SQLite (`tasks.db` / `gorevler.db`)
- **Dokümantasyon:** Swagger / OpenAPI UI

### Frontend (UI Katmanı)
- **Kütüphane/Framework:** React.js
- **Stil Yönetimi:** Tailwind CSS (Modern & Duyarlı Arayüz Tasarımı)
- **Durum Yönetimi:** React Hooks (`useState`, `useEffect`)
- **Veri İletişimi:** Fetch API (Asenkron HTTP İstekleri)

---

## ⚙️ Sistem Gereksinimleri
Projenin yerel makinenizde çalıştırılabilmesi için aşağıdaki araçların kurulu olması gerekmektedir:
- [.NET 8 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) (v18 veya üzeri)
- Git

---

## 🚀 Projeyi Yerel Ortamda Çalıştırma

Proje **monorepo** yapısında olup, frontend ve backend katmanları kendi içlerinde bağımsız (decoupled) şekilde çalışmaktadır. Projeyi klonladıktan sonra aşağıdaki adımları sırasıyla uygulayabilirsiniz:

### 1. Depoyu Klonlayın
```bash
git clone [https://github.com/yagmurinann/Task-Tracking-System.git](https://github.com/yagmurinann/Task-Tracking-System.git)
cd Task-Tracking-System
2. Backend (API) Katmanını Ayağa Kaldırma
Terminalde .NET projesinin olduğu klasöre geçiş yapın, gerekli bağımlılıkları restore edin ve projeyi çalıştırın:

Bash
cd GorevTakibiSistemi.API
dotnet restore
dotnet run
API sunucusu varsayılan olarak http://localhost:5225 (veya HTTP protokol yapısına göre yerel loopback IP adresi üzerinden) aktif hale gelecektir. Swagger arayüzüne http://localhost:5225/swagger adresinden erişebilirsiniz.

3. Frontend (UI) Katmanını Ayağa Kaldırma
Yeni bir terminal sekmesi açarak React projesinin olduğu klasöre geçiş yapın, paketleri yükleyin ve geliştirme sunucusunu başlatın:

Bash
cd gorev-takibi-ui
npm install
npm run dev
Kullanıcı arayüzü varsayılan olarak http://localhost:5173 portunda çalışacaktır. Tarayıcınızda bu adrese giderek uygulamayı kullanmaya başlayabilirsiniz.

🛡️ Güvenlik ve Entegrasyon Yapılandırmaları (CORS & SSL)
CORS Politikası: API katmanında (Program.cs), frontend uygulamasının (:5173) güvenli istek atabilmesi için ReactPolicy adında özel bir CORS kuralı tanımlanmıştır.

Protokol Yönetimi: Lokal ortamdaki tarayıcıların otomatik HTTPS zorlamasından (HSTS) kaynaklanan ERR_SSL_PROTOCOL_ERROR el sıkışma hatalarını önlemek amacıyla, ağ kuryesi yerel HTTP IP adresi (127.0.0.1:5225) üzerinden güvenli ve kararlı bir şekilde haberleşecek biçimde entegre edilmiştir.

İzolasyon: Projenin sistem derleme çıktıları (bin/, obj/), yerel veritabanı dosyaları (*.db) ve üçüncü parti paket bağımlılıkları (node_modules/) global .gitignore mimarisi ile repodan izole edilerek temiz kod (clean code) standartları korunmuştur.

📝 Lisans ve Geliştirici Bilgisi
Bu proje Yağmur İnan tarafından bilgisayar mühendisliği staj çalışmaları kapsamında geliştirilmiştir.
