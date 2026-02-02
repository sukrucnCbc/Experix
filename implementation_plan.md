# Implementation Plan - ExperixV.0

Bu belge, proje üzerinde yapılan değişiklikleri ve gelecek görevleri takip etmek için oluşturulmuştur.

## Tamamlanan Değişiklikler

- [x] **Talep Detayları İyileştirmeleri**
    - "Son Teslim Tarihi" alanı eklendi.
    - "Talep No" input alanından çıkarılıp kartın sağ üst köşesine bilgi kartı olarak taşındı.
    - Form düzeni daha simetrik ve dengeli hale getirildi.
    - `valuationSchema` yeni alanlarla güncellendi.

- [x] **Banka Seçimi Dropdown Dönüşümü**
    - `src/lib/constants/banks.ts` dosyası oluşturuldu (Tier 1 ve Tier 2 bankalar).
    - `SelectInput` bileşeni `optgroup` (gruplandırılmış seçenekler) desteği için güncellendi.
    - `NewValuationPage` üzerindeki "Banka Adı" inputu dropdown menüye çevrildi.

- [x] **Tapu Sicil - Takidat/Şerh/Rehin Yapılandırılması**
    - `valuationSchema` üzerinde şerh ve rehin alanları tapu bazlı hale getirildi.
    - Her bir Tapu kartı içine "Beyan/Şerh/Haciz Ekle" ve "Rehin Bilgisi Ekle" butonları gömüldü.
    - Veri eklendiğinde kartın dinamik olarak büyümesi (expand) sağlandı.
    - Genel Yasal Notlar ve Taslaklar sistemi rapor bazlı olarak korunarak ayrı bir kartta sunuldu.
    - Tasarım "LeadLogic" estetiğine (32px radius, modern gölgeler) uygun hale getirildi.

## Aktif Görevler

- [ ] (Sıradaki görevi buraya ekleyin)

## Proje Durumu
- **Durum:** Ayakta (Localhost:3000)
- **Son Güncelleme:** 31.01.2026 19:59
