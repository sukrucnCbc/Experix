/**
 * KML İşlemleri için Yardımcı Fonksiyonlar
 * 
 * Bu dosya KML (Keyhole Markup Language) dosyalarını parse etmek ve
 * coğrafi koordinatlarla çalışmak için kullanılır.
 */

export interface Coordinate {
    lat: number;
    lon: number;
}

/**
 * KML string'inden koordinatları çıkarır
 * 
 * @param kmlString - Parse edilecek KML içeriği
 * @returns Koordinat dizisi veya null (parse başarısız olursa)
 * 
 * NASIL ÇALIŞIR:
 * 1. KML bir XML formatıdır, DOMParser ile parse ediyoruz
 * 2. <coordinates> tag'ini buluyoruz
 * 3. İçindeki text'i split ederek tek tek koordinatlara ayırıyoruz
 * 4. Her koordinat "boylam,enlem,yükseklik" formatında (KML standardı)
 */
export function parseKMLCoordinates(kmlString: string): Coordinate[] | null {
    try {
        // XML parser oluştur (browser ve Node.js için farklı)
        const parser = typeof window !== 'undefined'
            ? new DOMParser()
            : null; // Server-side için farklı yaklaşım gerekir

        if (!parser) {
            // Node.js ortamında xml2js veya başka parser kullanılabilir
            console.warn('DOMParser not available in this environment');
            return parseKMLCoordinatesManually(kmlString);
        }

        const xmlDoc = parser.parseFromString(kmlString, 'text/xml');

        // <coordinates> tag'ini bul
        const coordinatesElement = xmlDoc.getElementsByTagName('coordinates')[0];

        if (!coordinatesElement?.textContent) {
            console.error('No coordinates found in KML');
            return null;
        }

        const coordinatesText = coordinatesElement.textContent.trim();

        // Koordinatları parse et
        // Format: "lon1,lat1,alt1 lon2,lat2,alt2 lon3,lat3,alt3"
        const points = coordinatesText
            .split(/\s+/) // Boşluklara göre ayır
            .map(point => {
                const [lon, lat, alt] = point.split(',').map(Number);
                return { lat, lon };
            })
            .filter(point => !isNaN(point.lat) && !isNaN(point.lon)); // Geçersiz değerleri filtrele

        return points.length > 0 ? points : null;
    } catch (error) {
        console.error('Error parsing KML:', error);
        return null;
    }
}

/**
 * Server-side (Node.js) için manuel KML parse
 * Regex kullanarak coordinates tag'ini bulur
 */
function parseKMLCoordinatesManually(kmlString: string): Coordinate[] | null {
    try {
        // <coordinates>...</coordinates> içeriğini regex ile bul
        const coordMatch = kmlString.match(/<coordinates>([\s\S]*?)<\/coordinates>/);

        if (!coordMatch || !coordMatch[1]) {
            return null;
        }

        const coordinatesText = coordMatch[1].trim();

        const points = coordinatesText
            .split(/\s+/)
            .map(point => {
                const [lon, lat] = point.split(',').map(Number);
                return { lat, lon };
            })
            .filter(point => !isNaN(point.lat) && !isNaN(point.lon));

        return points.length > 0 ? points : null;
    } catch (error) {
        console.error('Error in manual KML parsing:', error);
        return null;
    }
}

/**
 * Koordinat dizisinden merkez noktayı (centroid) hesaplar
 * 
 * @param points - Koordinat dizisi
 * @returns Merkez koordinat
 * 
 * CENTROID NEDİR?
 * Bir şeklin geometrik merkezi. Basitçe, tüm noktaların ortalaması.
 * 
 * FORMÜL:
 * Merkez Lat = (Lat1 + Lat2 + ... + LatN) / N
 * Merkez Lon = (Lon1 + Lon2 + ... + LonN) / N
 * 
 * NEDEN KULLANıYORUZ?
 * Parsel sınırlarının ortasını bulmak için. Haritada parseli gösterirken
 * tam ortasına zoom yapabiliyoruz.
 */
export function calculateCentroid(points: Coordinate[]): Coordinate | null {
    if (!points || points.length === 0) {
        return null;
    }

    // Tüm lat ve lon değerlerini topla
    const sum = points.reduce(
        (acc, point) => ({
            lat: acc.lat + point.lat,
            lon: acc.lon + point.lon,
        }),
        { lat: 0, lon: 0 }
    );

    // Ortalamayı al (toplam / nokta sayısı)
    return {
        lat: sum.lat / points.length,
        lon: sum.lon / points.length,
    };
}

/**
 * KML string'inin geçerli olup olmadığını kontrol eder
 * 
 * @param kmlString - Kontrol edilecek KML
 * @returns Geçerli ise true
 * 
 * KONTROLLER:
 * 1. String boş mu?
 * 2. <kml> tag'i var mı?
 * 3. <coordinates> tag'i var mı?
 */
export function validateKML(kmlString: string): boolean {
    if (!kmlString || kmlString.trim().length === 0) {
        return false;
    }

    // Temel KML yapısını kontrol et
    const hasKmlTag = kmlString.includes('<kml') || kmlString.includes('<?xml');
    const hasCoordinates = kmlString.includes('<coordinates>');

    return hasKmlTag && hasCoordinates;
}

/**
 * Koordinatları KML formatına dönüştürür (ihtiyaç olursa)
 * 
 * @param points - Koordinat dizisi
 * @param name - Parsel adı/açıklama
 * @returns KML string
 */
export function coordinatesToKML(points: Coordinate[], name: string = 'Parsel'): string {
    const coordinatesString = points
        .map(p => `${p.lon},${p.lat},0`)
        .join(' ');

    return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${name}</name>
    <Placemark>
      <name>${name}</name>
      <Polygon>
        <outerBoundaryIs>
          <LinearRing>
            <coordinates>
              ${coordinatesString}
            </coordinates>
          </LinearRing>
        </outerBoundaryIs>
      </Polygon>
    </Placemark>
  </Document>
</kml>`;
}

/**
 * Koordinatları daha okunabilir formata dönüştürür
 * 
 * @param coord - Koordinat
 * @param precision - Ondalık hassasiyet (default: 6)
 * @returns Format edilmiş string
 */
export function formatCoordinate(coord: Coordinate, precision: number = 6): string {
    return `${coord.lat.toFixed(precision)}, ${coord.lon.toFixed(precision)}`;
}
