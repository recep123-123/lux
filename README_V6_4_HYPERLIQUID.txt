OMNINOMICS v6.4 — Hyperliquid Public Data Motoru

Bu sürüm v6.3 üzerine kuruludur ve Hyperliquid resmi public API entegrasyonunu ekler.

Eklenenler:
1. Yeni API endpoint: /api/hyperliquid
   - mode=overview: tüm perp coinler için funding, OI, volume, premium, impact price
   - mode=symbol&symbol=BTCUSDT: seçili coin + l2Book detayları
   - mode=whale: açık Hyperliquid cüzdan adresleri için clearinghouseState / pozisyon takibi

2. Yeni frontend sayfası: Hyperliquid Akışı
   - Toplam OI
   - 24s notional hacim
   - Long / short crowding sayımı
   - Coin bazlı funding, premium, OI, impact spread
   - Seçili coin L2 spread / order book imbalance
   - Opsiyonel whale cüzdan takip alanı

3. Karar motoru overlay entegrasyonu
   - Long crowding varsa long sinyaller cezalandırılır.
   - Short crowding varsa short sinyaller cezalandırılır.
   - Impact spread yüksekse slippage/riskScale düşürülür.
   - Whale net long/short takip edilen cüzdanlarda sinyal yönüne göre boost/ceza verir.

4. Hyperliquid WebSocket hazırlığı
   - wss://api.hyperliquid.xyz/ws için CSP izni eklendi.
   - allMids aboneliğiyle canlı mid fiyat akışı başlatılabilir.

Kurulum:
- GitHub/Vercel'e mevcut proje gibi yükle.
- API key gerekmez.
- vercel.json içinde /api/hyperliquid rewrite eklenmiştir.

Not:
TraderMap doğrudan kazınmaz. Bu sürüm aynı sınıftaki verileri Hyperliquid resmi public API üzerinden çeker.
