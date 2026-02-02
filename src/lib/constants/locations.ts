export const CITIES = [
    "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin", "Aydın",
    "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa",
    "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan", "Erzurum", "Eskişehir",
    "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul", "İzmir",
    "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kırıkkale", "Kırklareli", "Kırşehir", "Kilis", "Kocaeli", "Konya", "Kütahya",
    "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş", "Nevşehir", "Niğde", "Ordu", "Osmaniye",
    "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas", "Şanlıurfa", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli",
    "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak"
];

// Basitleştirilmiş İlçe Listesi (Örnekler ve Amasya İçin)
// Gerçek projede bu bir API'den veya JSON veritabanından gelmeli
export const DISTRICTS: Record<string, string[]> = {
    "Amasya": ["Merkez", "Merzifon", "Suluova", "Taşova", "Hamamözü", "Gümüşhacıköy", "Göynücek"],
    "İstanbul": ["Kadıköy", "Üsküdar", "Beşiktaş", "Şişli", "Ataşehir", "Ümraniye", "Pendik", "Kartal", "Maltepe", "Fatih", "Beyoğlu", "Bakırköy"],
    "Ankara": ["Çankaya", "Keçiören", "Yenimahalle", "Mamak", "Etimesgut", "Sincan", "Altındağ", "Pursaklar", "Gölbaşı"],
    "İzmir": ["Konak", "Karşıyaka", "Bornova", "Buca", "Çiğli", "Gaziemir", "Balçova", "Narlıdere"],
    // Diğer iller seçilirse default olarak Merkez gösterilir
};

export const DEFAULT_DISTRICTS = ["Merkez", "İlçe Seçiniz"];
