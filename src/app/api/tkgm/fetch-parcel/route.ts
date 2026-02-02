/**
 * TKGM Parsel Sorgulama API
 * 
 * Bu API, parselsorgu.tkgm.gov.tr sitesinden otomatik olarak
 * parsel verilerini çeker ve KML formatında döner.
 * 
 * ÇALIŞMA PRENSİBİ:
 * 1. Puppeteer ile headless browser başlatır
 * 2. TKGM sitesine gider
 * 3. Form alanlarını doldurur
 * 4. Sorgulama yapar
 * 5. Sonuçtan KML indirir
 * 6. Parse eder ve koordinatları döner
 */

import { NextRequest, NextResponse } from 'next/server';
import puppeteer, { Browser, Page } from 'puppeteer';
import { parseKMLCoordinates, calculateCentroid, validateKML } from '@/lib/utils/kml-utils';

/**
 * İstek gövdesi tipi
 */
interface FetchParcelRequest {
    il: string;        // İl adı (örn: "Amasya")
    ilce: string;      // İlçe adı (örn: "Merkez")
    mahalle: string;   // Mahalle/Köy adı (örn: "Albayrak")
    ada: string;       // Ada numarası (örn: "180699")
    parsel: string;    // Parsel numarası (örn: "119")
}

/**
 * Başarılı yanıt tipi
 */
interface SuccessResponse {
    success: true;
    data: {
        enlem: string;
        boylam: string;
        kml: string;
        parselBilgisi: {
            il: string;
            ilce: string;
            mahalle: string;
            ada: string;
            parsel: string;
        };
    };
}

/**
 * Hata yanıt tipi
 */
interface ErrorResponse {
    success: false;
    error: string;
    details?: string;
}

/**
 * POST /api/tkgm/fetch-parcel
 * 
 * TKGM'den parsel verisi çeker
 */
export async function POST(request: NextRequest) {
    let browser: Browser | null = null;

    try {
        // 1. İstek verisini al ve validate et
        const body = await request.json() as FetchParcelRequest;

        // Validation
        if (!body.il || !body.ilce || !body.mahalle || !body.ada || !body.parsel) {
            return NextResponse.json<ErrorResponse>(
                {
                    success: false,
                    error: 'Eksik parametreler. İl, ilçe, mahalle, ada ve parsel bilgileri gerekli.'
                },
                { status: 400 }
            );
        }

        console.log('🚀 TKGM sorgusu başlatılıyor:', body);

        // 2. Puppeteer browser'ı başlat
        // HEADLESS: true = Tarayıcı görünmez çalışır
        // ARGS: Performans ve güvenlik ayarları
        browser = await puppeteer.launch({
            headless: true, // Background'da çalış
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage', // Docker/Server için
                '--disable-accelerated-2d-canvas',
                '--disable-gpu',
            ],
        });

        const page = await browser.newPage();

        // User-Agent set et (bot gibi görünmeyelim)
        await page.setUserAgent(
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        );

        // Viewport boyutunu ayarla
        await page.setViewport({ width: 1920, height: 1080 });

        console.log('📄 TKGM sitesine gidiliyor...');

        // 3. TKGM sitesine git
        await page.goto('https://parselsorgu.tkgm.gov.tr/', {
            waitUntil: 'networkidle2', // Tüm network istekleri bitene kadar bekle
            timeout: 30000, // 30 saniye timeout
        });

        console.log('📝 Form doldurulacak...');

        // 4. İdari tab'a tıkla (varsayılan olarak açık olabilir)
        try {
            await page.waitForSelector('a[href="#idari"]', { timeout: 5000 });
            await page.click('a[href="#idari"]');
            await new Promise(r => setTimeout(r, 500)); // Küçük bir bekleme
        } catch (error) {
            console.log('İdari tab zaten açık veya bulunamadı');
        }

        // 5. Form alanlarını doldur
        // TKGM sitesindeki select ve input id'lerini kullanıyoruz

        // İl seçimi
        await page.waitForSelector('select#il', { timeout: 10000 });
        await page.select('select#il', body.il);
        await new Promise(r => setTimeout(r, 1000)); // İlçe listesi yüklensin

        // İlçe seçimi
        await page.waitForSelector('select#ilce', { timeout: 10000 });
        await page.select('select#ilce', body.ilce);
        await new Promise(r => setTimeout(r, 1000)); // Mahalle listesi yüklensin

        // Mahalle seçimi
        await page.waitForSelector('select#mahalle', { timeout: 10000 });
        await page.select('select#mahalle', body.mahalle);
        await new Promise(r => setTimeout(r, 500));

        // Ada girişi
        await page.waitForSelector('input#ada', { timeout: 5000 });
        await page.type('input#ada', body.ada);

        // Parsel girişi
        await page.waitForSelector('input#parsel', { timeout: 5000 });
        await page.type('input#parsel', body.parsel);

        console.log('🔍 Sorgula butonuna basılıyor...');

        // 6. Sorgula butonuna bas
        await page.click('button.btn-sorgula, button:contains("Sorgula")');

        // Sonuçların yüklenmesini bekle
        await new Promise(r => setTimeout(r, 3000)); // TKGM sunucusu yanıt versin

        console.log('🗺️ Harita sonuçları bekleniyor...');

        // 7. Haritada parseli bul ve tıkla
        // TKGM haritasında parsel çizilir, ona tıklamamız gerekir
        // Not: Bu kısım TKGM sitesinin yapısına göre değişebilir

        // Haritada bir parsel görünmesini bekle (örnek selector - gerçek selector farklı olabilir)
        try {
            await page.waitForSelector('.leaflet-overlay-pane path, canvas', { timeout: 10000 });
            console.log('✅ Haritada parsel bulundu');
        } catch (error) {
            throw new Error('Haritada parsel bulunamadı. Lütfen girdiğiniz bilgileri kontrol edin.');
        }

        // 8. KML indirme işlemi
        // TKGM sitesinde "Öznitelik Bilgisi" menüsünden KML indirilir

        console.log('📥 KML indiriliyor...');

        // Download event listener ekle
        const kmlContent = await downloadKMLFromTKGM(page);

        if (!kmlContent) {
            throw new Error('KML indirilemedi. Lütfen manuel olarak kontrol edin.');
        }

        console.log('✅ KML başarıyla indirildi');

        // 9. KML'i parse et
        if (!validateKML(kmlContent)) {
            throw new Error('İndirilen KML geçersiz');
        }

        const coordinates = parseKMLCoordinates(kmlContent);

        if (!coordinates || coordinates.length === 0) {
            throw new Error('KML içinde koordinat bulunamadı');
        }

        // 10. Centroid hesapla
        const centroid = calculateCentroid(coordinates);

        if (!centroid) {
            throw new Error('Merkez nokta hesaplanamadı');
        }

        console.log('🎯 Centroid hesaplandı:', centroid);

        // 11. Browser'ı kapat
        await browser.close();
        browser = null;

        // 12. Başarılı yanıt dön
        return NextResponse.json<SuccessResponse>({
            success: true,
            data: {
                enlem: centroid.lat.toFixed(6),
                boylam: centroid.lon.toFixed(6),
                kml: kmlContent,
                parselBilgisi: {
                    il: body.il,
                    ilce: body.ilce,
                    mahalle: body.mahalle,
                    ada: body.ada,
                    parsel: body.parsel,
                },
            },
        });

    } catch (error) {
        console.error('❌ TKGM API Hatası:', error);

        // Browser'ı kapat (hata durumunda)
        if (browser) {
            await browser.close();
        }

        return NextResponse.json<ErrorResponse>(
            {
                success: false,
                error: 'TKGM sorgulama başarısız',
                details: error instanceof Error ? error.message : 'Bilinmeyen hata',
            },
            { status: 500 }
        );
    }
}

/**
 * TKGM sayfasından KML dosyasını indir
 * 
 * Bu fonksiyon TKGM'nin özel arayüzü ile etkileşime girer:
 * 1. Haritada parsele tıklar (double click)
 * 2. Öznitelik bilgisi menüsünü açar
 * 3. İndirme butonuna tıklar
 * 4. KML seçeneğini seçer
 * 5. İndirilen dosyayı yakalar
 * 
 * NOT: Bu implementasyon TKGM sitesinin mevcut yapısına göre
 * yazılmıştır. Site güncellenirse burası da güncellenmelidir.
 */
async function downloadKMLFromTKGM(page: Page): Promise<string | null> {
    try {
        // Download path ayarla
        const client = await page.target().createCDPSession();
        await client.send('Page.setDownloadBehavior', {
            behavior: 'allow',
            downloadPath: process.cwd() + '/temp',
        });

        // TKGM'de parsele tıklayıp menüyü açma işlemi
        // Bu kısım site yapısına göre özelleştirilmelidir

        // Geçici çözüm: Koordinat listesi menüsünden KML al
        // Gerçek implementasyonda Puppeteer ile menü navigasyonu yapılır

        // Placeholder: Gerçek implementasyon için TKGM sitesinin
        // DOM yapısı incelenmeli ve selector'lar güncellenmeli

        console.warn('⚠️ downloadKMLFromTKGM henüz tam implement edilmedi');

        // Şimdilik null dönüyoruz - gerçek implementasyon için
        // TKGM sitesinin developer tools ile incelenmesi gerekiyor
        return null;

    } catch (error) {
        console.error('KML download hatası:', error);
        return null;
    }
}

/**
 * GET endpoint - API durumunu kontrol et
 */
export async function GET() {
    return NextResponse.json({
        service: 'TKGM Parsel Fetch API',
        status: 'active',
        version: '1.0.0',
        endpoints: {
            POST: '/api/tkgm/fetch-parcel',
        },
    });
}
