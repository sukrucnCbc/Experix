import { z } from 'zod';

// Alt Şemalar

// 4.1.2 Şerh – Beyan – İrtifak
const SerhBeyanSchema = z.object({
    yasal_tip: z.string().optional(),
    aciklama: z.string().optional(),
    tarih: z.string().optional(),
    yevmiye_no: z.string().optional(),
});

// 4.1.3 Rehin Bilgileri
const RehinSchema = z.object({
    yasal_tip: z.string().optional(),
    banka_adi: z.string().optional(),
    tutar: z.string().optional(),
    derece: z.string().optional(),
    tarih: z.string().optional(),
    yevmiye_no: z.string().optional(),
});

// 4.1.1 Tapu Detay (Her bir tapu için)
const TapuKayitSchema = z.object({
    id: z.string().optional(), // Frontend key
    tapu_tarihi: z.string().optional(),
    il: z.string().min(1, 'İl zorunludur'),
    ilce: z.string().min(1, 'İlçe zorunludur'),
    mahalle: z.string().min(1, 'Mahalle zorunludur'),
    cilt_no: z.string().optional(),
    sayfa_no: z.string().optional(),
    ada: z.string().min(1, 'Ada no zorunludur'),
    parsel: z.string().min(1, 'Parsel no zorunludur'),
    yuzolcumu: z.string().min(1, 'Yüzölçümü zorunludur'),
    bagimsiz_bolum_nitelik: z.string().optional(),
    brut_alan: z.string().optional(),
    net_alan: z.string().optional(),
    blok_no: z.string().optional(),
    kat_no: z.string().optional(),
    bagimsiz_bolum_no: z.string().optional(),
    ana_tasinmaz_niteligi: z.string().optional(), // Arsa, Tarla vb.

    // Tarla Özel Alanları
    mevkii: z.string().optional(),
    niteligi: z.string().optional(), // Tarla niteliği
    cephe_kenar: z.string().optional(),
    tarla_ozellik_diger: z.string().optional(),
    kadastral_cephe: z.boolean().optional(),
    sulama_imkani: z.boolean().optional(),
    parsel_uzerinde_yapi: z.boolean().optional(),
    parsel_uzerinde_urun: z.boolean().optional(),
    tarla_metin_taslaklari: z.array(z.string()).default([]),

    // Tarla Dinamik Taslak Alanları
    tarla_taslak_ilce: z.string().optional(),
    tarla_taslak_sulu: z.string().optional(),
    tarla_taslak_kuru: z.string().optional(),
    tarla_taslak_dikili: z.string().optional(),
    tarla_taslak_ortu_alti: z.string().optional(),
    tarla_taslak_onaylandi: z.boolean().default(false),

    // Back to per-tapu
    serhler: z.array(SerhBeyanSchema).default([]),
    rehinler: z.array(RehinSchema).default([]),
});

// 6. Kurum İncelemeleri
const RuhsatSchema = z.object({
    ruhsat_tarihi: z.string().optional(),
    ruhsat_no: z.string().optional(),
    ruhsat_tipi: z.string().optional(), // Tadilat, Yeni Yapı
    aciklama: z.string().optional(),
});

const YapiKullanimSchema = z.object({
    var_yok: z.enum(['Var', 'Yok']).optional(),
    belge_tarihi: z.string().optional(),
    belge_no: z.string().optional(),
});

const EnerjiKimlikSchema = z.object({
    var_yok: z.enum(['Var', 'Yok']).optional(),
    belge_no: z.string().optional(),
    sinif: z.string().optional(),
});

// 7. İmar Durumu
const ImarDurumuSchema = z.object({
    belediye_adi: z.string().optional(),
    plan_turu: z.string().optional(), // 1/1000 Uygulama İmar Planı
    olcek: z.string().optional(),
    taks: z.string().optional(),
    kaks_emsal: z.string().optional(),
    kat_adedi: z.string().optional(),
    on_bahce_mesafe: z.string().optional(),
    yan_bahce_mesafe: z.string().optional(),
    arka_bahce_mesafe: z.string().optional(),
    fonksiyon: z.string().optional(), // Konut Alanı, Ticaret Alanı
});

const BolgeOzelligiSchema = z.object({
    id: z.string(),
    text: z.string(),
    isActive: z.boolean().default(false),
});

// --- ANA ŞEMA ---
export const valuationSchema = z.object({
    // 3.1 Talepler Bölümü
    talep_no: z.string().optional(), // Otomatik
    talep_tipi: z.enum(['Tekli', 'Coklu']).default('Tekli'),
    talep_tarihi: z.string().default(() => new Date().toISOString().split('T')[0]),
    son_teslim_tarihi: z.string().optional(),
    musteri_adi: z.string().min(1, 'Müşteri adı zorunludur'),
    banka_adi: z.string().min(1, 'Banka adı zorunludur'),
    banka_sube: z.string().optional(),
    firma_adi: z.string().optional(),
    uzman_adi: z.string().optional(),

    // Talep Konumu (Genel)
    il: z.string().min(1, 'İl seçiniz'),
    ilce: z.string().min(1, 'İlçe seçiniz'),
    mahalle: z.string().min(1, 'Mahalle giriniz'),

    // Tapu Türü (Koşullu Alanlar İçin)
    tapu_turu: z.enum(['Arsa_Tarla', 'Kat_Mulkiyeti', 'Kat_Irtifaki', 'Hisseli']).default('Arsa_Tarla'),
    // Koşullu (Eğer Kat mülkiyeti seçilirse)
    request_blok_no: z.string().optional(),
    request_kat_no: z.string().optional(),
    request_bb_no: z.string().optional(),

    // 4. Tapu Sicil Bilgileri (Array)
    tapu_kayitlari: z.array(TapuKayitSchema).default([{
        il: '', ilce: '', mahalle: '', ada: '', parsel: '', yuzolcumu: '',
        serhler: [], rehinler: [], tarla_metin_taslaklari: [],
        tarla_taslak_onaylandi: false
    }]), // En az 1 tane

    // Legal Notes & Templates (Report level)
    yasal_notlar: z.string().optional(),
    yasal_not_taslaklari: z.array(z.string()).default([]),

    // 5. Adres - Ulaşım - Çevre
    acik_adres: z.string().optional(),
    adres_cadde: z.string().optional(),
    adres_site_apt: z.string().optional(),
    adres_kapi_no: z.string().optional(),
    uavt_no: z.string().optional(),
    koordinat_enlem: z.string().optional(),
    koordinat_boylam: z.string().optional(),
    adres_tarifi: z.string().optional(),

    ulasim_imkanlari: z.string().optional(),
    cevre_ozellikleri: z.array(z.string()).optional(), // Checkbox listesi
    bolge_ozellikleri: z.array(BolgeOzelligiSchema).default([
        { id: '1', text: 'Bölge yapılaşmanın az olduğu bir bölgede özelliği göstermektedir.', isActive: false },
        { id: '2', text: 'Yakın çevresinde taşınmaza benzer özellikler gösteren birçok ekilebilir tarım arazisi bulunmaktadır.', isActive: false },
        { id: '3', text: 'Köyün ekonomisi genellikle tarım ve hayvancılığa dayanmaktadır.', isActive: false },
        { id: '4', text: 'Taşınmaza özel araçlar ile ulaşım sağlanılmaktadır.', isActive: false },
        { id: '5', text: 'Bölge geneli sulu/susuz tarım arazilerinden oluşmaktadır.', isActive: false },
        { id: '6', text: 'Bölge halkı geçimini genellikle hayvancılıkla ve tarımla sağlamaktadır.', isActive: false },
        { id: '7', text: 'Bölgede yapılaşma köy yerleşik alanı içerisinde 1-2 katlı müstakil konutlar şeklindedir.', isActive: false },
        { id: '8', text: 'Ulaşım hususi ve toplu taşıma araçları sağlanabilmekte olup, ulaşım sorunu yoktur.', isActive: false },
    ]),

    // 6. Kurum İncelemeleri
    api_ruhsat: RuhsatSchema.optional(),
    api_yapi_kullanim: YapiKullanimSchema.optional(),
    api_enerji_kimlik: EnerjiKimlikSchema.optional(),
    mimari_proje_notlari: z.string().optional(),

    // 7. İmar Durumu
    imar_durumu: ImarDurumuSchema.optional(),

    // 8. Emsal Bilgileri
    emsal_aciklamalari: z.string().optional(),
    emsal_durumu: z.string().optional(),
    emsal_kimden: z.string().optional(),
    emsal_telefon: z.string().optional(),
    emsal_aciklama: z.string().optional(),
    emsal_satis_fiyati: z.string().optional(),
    emsal_kullanim_alani: z.string().optional(),
    emsal_birim_fiyati: z.string().optional(),
    emsal_pazarlik_orani: z.string().optional(),
    emsal_serefiye_orani: z.string().optional(),
    emsal_net_birim_fiyati: z.string().optional(),

    // 9. Ana Gayrimenkul
    fiziki_yapi: z.string().optional(), // Betonarme, Çelik
    bina_yasi: z.string().optional(),
    toplam_kat_sayisi: z.string().optional(),
    insaat_kalitesi: z.enum(['Luks', '1.Sinif', '2.Sinif', '3.Sinif', 'Basit']).optional(),

    // 10. Değerleme Bilgileri
    satis_kabiliyeti_tab: z.string().optional(),
    satis_kabiliyeti_text: z.string().optional(),
    olumlu_faktorler: z.array(z.string()).default([]),
    olumsuz_faktorler: z.array(z.string()).default([]),
    degerleme_detay_tab: z.string().optional(),
    degerleme_detayi: z.string().optional(),

    // Değerleme Sonuçları - Yasal
    yasal_ada_no: z.string().optional(),
    yasal_parsel_no: z.string().optional(),
    yasal_nitelik: z.string().optional(),
    yasal_alan: z.string().optional(),
    yasal_birim_deger: z.string().optional(),
    toplam_yasal_deger: z.string().optional(),

    // Değerleme Sonuçları - Mevcut
    mevcut_ada_no: z.string().optional(),
    mevcut_parsel_no: z.string().optional(),
    mevcut_nitelik: z.string().optional(),
    mevcut_alan: z.string().optional(),
    mevcut_birim_deger: z.string().optional(),
    toplam_mevcut_deger: z.string().optional(),

    // 11. Değerleme Detayları
    satis_kabiliyeti: z.enum(['Yuksek', 'Orta', 'Dusuk', 'Zor']).optional(),
    satis_kabiliyeti_notu: z.string().optional(),
    uzman_yorumu: z.string().optional(),

    // 11.3 Değer Takdiri (Basit versiyon)
    takdir_edilen_deger: z.string().optional(),
    para_birimi: z.enum(['TL', 'USD', 'EUR']).default('TL'),
});

export type ValuationFormValues = z.infer<typeof valuationSchema>;
