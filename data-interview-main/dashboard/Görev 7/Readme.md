*** Next.js Dashboard Açıklaması ***

Bu projede Next.js kullanılarak basit bir veri görselleştirme dashboard’u geliştirilmiştir.

---

*** Genel Yapı***

Bu dashboard iki ana parçadan oluşur:

**1. Backend (API)
- SQLite veritabanına bağlanır
- Kullanıcı ve event verilerini birleştirir
- Abonelik gelirlerini ülke bazında gruplar

** 2. Frontend
- API’den gelen veriyi çeker
- Recharts kullanarak bar chart (çubuk grafik) olarak görselleştirir

---

***  Backend API Ne Yapar?***

API şu görevleri yerine getirir:

- Veritabanına bağlanır (SQLite)
- `users` ve `user_events` tablolarını JOIN eder
- Sadece abonelik gelirlerini filtreler:
  - `subscription_started`
  - `subscription_renewed`
- Ülke bazında toplam geliri hesaplar


```json
{
  "rows": [
    { "country": "NL", "arppu": 22.38 },
    { "country": "TR", "arppu": 13.30 },
    { "country": "US", "arppu": 25.06 }
   
    
  ]
}
