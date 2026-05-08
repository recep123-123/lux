OMNINOMICS v6.1 - Mobil GitHub Dostu Paket

Bu paket, telefonda GitHub'a yüklerken yaşanan çökme/çok dosya sorununu azaltmak için sadeleştirildi.

Yapı:
- public/index.html : Tüm arayüz, CSS ve JS tek dosyada toplandı.
- api/*.js          : Vercel serverless API endpointleri.
- vercel.json       : Vercel yönlendirme ve public output ayarı.
- package.json      : Minimal proje bilgisi.

GitHub/Vercel için:
1) Repo kökünde package.json, vercel.json, public klasörü ve api klasörü görünmeli.
2) Vercel'de import ederken framework olarak Other/Static seçilebilir.
3) Environment Variables içine CMC_API_KEY eklenirse CMC verileri daha düzgün çalışır.

Not:
Bu v6.1 paketinde frontend tek dosyaya indirildiği için GitHub mobil yükleme daha kolaydır.
Daha temiz modüler kaynak kodu v6.0 paketinde duruyor; bu paket deploy kolaylığı içindir.
