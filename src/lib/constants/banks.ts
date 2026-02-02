export const BANKS_TIER1 = [
    "T.C. Ziraat Bankası",
    "Türkiye İş Bankası",
    "Türkiye Garanti Bankası (Garanti BBVA)",
    "Akbank",
    "Yapı ve Kredi Bankası",
    "Türkiye Halk Bankası (Halkbank)",
    "Türkiye Vakıflar Bankası (VakıfBank)",
    "QNB Finansbank",
    "DenizBank",
    "Türk Ekonomi Bankası (TEB)"
];

export const BANKS_TIER2 = [
    "Kuveyt Türk Katılım Bankası",
    "Türkiye Finans Katılım Bankası",
    "HSBC Bank",
    "ING Bank",
    "Şekerbank",
    "Alternatif Bank",
    "ICBC Turkey Bank",
    "Anadolubank",
    "Odeabank",
    "Burgan Bank",
    "Aktif Yatırım Bankası (Aktif Bank)",
    "Albaraka Türk Katılım Bankası",
    "Emlak Katılım Bankası",
    "Ziraat Katılım Bankası",
    "Vakıf Katılım Bankası"
];

export const ALL_BANKS = [
    ...BANKS_TIER1,
    ...BANKS_TIER2
];

export const BANK_GROUPS = [
    { group: "Tier 1 Bankalar", items: BANKS_TIER1 },
    { group: "Tier 2 Bankalar", items: BANKS_TIER2 }
];
