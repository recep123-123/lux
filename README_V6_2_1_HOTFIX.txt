OMNINOMICS v6.2.1 — Hotfix + Veri Kalitesi Paketi

Bu paket v6.2 Rejim ve Risk Motoru üstüne 14 maddelik hotfix setini uygular:

1. MACD signal null/0 kirliliği düzeltildi.
2. Funding threshold raw/pct normalize edildi; 0.0005 raw = %0.05 olarak okunur.
3. Rejim sistemi merkezi üst katman haline getirildi; eski phase ayrıca saklanır.
4. Orderbook/depth likidite skoru karar katmanına bağlandı.
5. CMC API key yoksa CoinGecko Free fallback eklendi.
6. Mock veri satırları görsel olarak ayrıldı ve NO_TRADE'e zorlandı.
7. Signal Journal maxHigh/minLow/lastChecked persist eder hale getirildi.
8. Ayar ağırlıkları 100 toplamına normalize edilir hale getirildi.
9. localStorage save işlemi debounce edildi.
10. Sekme arka plandayken otomatik refresh pause edildi.
11. WebSocket/REST durum badge'i eklendi.
12. Mobil sidebar/grid ve mock satır stilleri düzeltildi.
13. Paper trade artık Signal Journal entry'si üretir.
14. Debug/error alanlarında HTML escape güvenliği artırıldı.

Not: Funding saatleri filtresi hâlâ eklenmedi. Sadece aşırı funding crowding/risk filtresi normalize edildi.
