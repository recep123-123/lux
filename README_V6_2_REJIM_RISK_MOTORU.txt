OMNINOMICS v6.2 — Rejim ve Risk Motoru

Bu paket v6.1 mobil/github kolay yükleme paketinin üzerine hazırlanmıştır.

Eklenenler:
1. Market rejim algılama: TRENDING_BULL / TRENDING_BEAR / RANGE / CHOP
2. Rejime göre sinyal kalite ayarı ve CHOP no-trade filtresi
3. Cross-asset veto: BTC zayıflığı, BTC dominance, likidite proxy ve funding crowding
4. Korelasyonlu pozisyon/sinyal veto sistemi
5. Düşük likidite seansı filtresi
6. Dinamik slippage v6.2
7. Walk-forward + Monte Carlo paneli
8. Sinyal atıf logu
9. Güvenli fractional Kelly v6.2 notu

Kullanıcı isteğiyle eklenmeyen:
- Funding saatleri filtresi yoktur. 00/08/16 UTC çevresinde otomatik zaman cezası uygulanmaz.
- Funding sadece kalabalık pozisyon/crowding riski olarak değerlendirilir.

Vercel ayarları:
Framework Preset: Other
Build Command: echo Static Vercel deployment ready
Output Directory: public
Install Command: echo No install required

CMC kullanacaksanız Vercel Environment Variables bölümüne CMC_API_KEY ekleyin.
