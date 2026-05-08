OMNINOMICS v6.2.2 — Stabilite ve Gerçek Zaman Hotfix

Bu paket v6.2.1 üzerine uygulanmıştır.

Uygulanan ana düzeltmeler:
1. clamp(NaN) düzeltildi.
2. Likidite karışımı idempotent hale getirildi.
3. Paper trade sayfası journal ile uyumlu hale getirildi.
4. runBt fast path zorunlu hale getirildi; analyze(slice) ağır yolu bypass edildi.
5. Frontend fetch timeout wrapper eklendi.
6. getMarket/getDerivatives istekleri AbortController signal kullanır.
7. WS badge / quick plan update / reconnect backoff eklendi.
8. Journal maxHigh/minLow pencere boşluğu daha güvenli izlenir.
9. Korelasyon vetosu iki geçişli hale getirildi; domino veto azaltıldı.
10. Mock fiyatı son canlı fiyattan seed alır.
11. decide() güçlü sinyal yönleri gap ile simetrikleştirildi.
12. Ağırlık normalizasyonu baseline toplam 110 ve min floor 1 ile düzeltildi.
13. derivFunding veri yolu liquidity.js summary dahil merkezi okur.
14. beforeunload save flush eklendi.
15. Mobil sticky WS badge ve sinyal değişim flash eklendi.
