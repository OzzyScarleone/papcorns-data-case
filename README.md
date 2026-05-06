---
##@author: Oğuzhan ALDA
## Case Study
---

### Events Tablosu
- id
- created_at (oluşturulma tarihi)
- attribution_source (kullanıcı kazanım kaynağı: instagram, tiktok, organic)
- country (ülke)
- name (kullanıcı adı)

---

### Events Tablosu
- id
- created_at (event tarihi)
- user_id (kullanıcı referansı)
- event_name (event türü):
  - trial_started
  - subscription_started
  - subscription_renewed
  - subscription_cancelled
- amount_usd (işlem tutarı)

---

##  Görev sonuçları

### 1. Ülke Bazlı Gelir (SQL)
Ülkelere göre toplam abonelik gelirleri hesaplanmıştır.

---

### 2. Instagram Trial Sayısı
Instagram üzerinden gelen kullanıcıların başlattığı trial event sayısı ölçülmüştür.

---

### 3. Acquisition Channel (Kullanıcı Kazanım Kanalı)
Yeni bir feature oluşturulmuştur:

- **Paid** → instagram, tiktok
- **Organic** → organic

---

### 4. Conversion Rate (Dönüşüm Oranı)
Aşağıdaki metrikler hesaplanmıştır:

- Genel trial → subscription dönüşüm oranı
- Kanal bazlı (acquisition_source) dönüşüm oranı

---

### 5. Abonelik Süresi (Subscription Duration)
Event timestamp’leri kullanılarak:

- kullanıcıların ortalama abonelik süresi
- ay cinsinden lifetime

tahmin edilmiştir.

---

### 6. LTV (Lifetime Value)
Ülke bazında:

- kullanıcı başına ortalama gelir (LTV)

hesaplanmıştır.

---

##  Bonus: Predictive LTV (pLTV)

Kullanıcı ID: **1001 (Bruce Wayne)** için pLTV hesaplanmıştır.

### Yaklaşım:

- Geçmiş aylık gelir hesaplandı
- Kullanıcının ortalama yaşam süresi tahmin edildi
- pLTV formülü uygulandı:

```text
pLTV = Ortalama Aylık Gelir × Beklenen Kullanıcı Yaşam Süresi
**


*** Next.js Dashboard Açıklaması **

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

