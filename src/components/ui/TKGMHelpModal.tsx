/**
 * TKGM KML Yardım Modal'ı
 * 
 * Kullanıcılara TKGM sitesinden KML dosyasını nasıl indireceğini
 * adım adım görsel olarak gösterir.
 * 
 * KULLANIM:
 * <TKGMHelpModal 
 *   isOpen={isOpen} 
 *   onClose={() => setIsOpen(false)}
 *   tapuBilgileri={{ il, ilce, mahalle, ada, parsel }}
 * />
 */

'use client';

import React from 'react';
import { X, ExternalLink, Download, MapPin, FileText, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TapuBilgileri {
    il?: string;
    ilce?: string;
    mahalle?: string;
    ada?: string;
    parsel?: string;
}

interface TKGMHelpModalProps {
    isOpen: boolean;
    onClose: () => void;
    tapuBilgileri?: TapuBilgileri;
}

export function TKGMHelpModal({ isOpen, onClose, tapuBilgileri }: TKGMHelpModalProps) {

    /**
     * TKGM URL'ini oluştur
     * 
     * Kullanıcıyı direkt sorgu sayfasına götürmek için URL parametreleri ekliyoruz.
     * Not: TKGM sitesi tam deep-link desteklemiyor, ama en azından ana sayfaya götürüyoruz.
     */
    const getTKGMUrl = () => {
        // Basit URL - kullanıcı manuel dolduracak
        return 'https://parselsorgu.tkgm.gov.tr/';
    };

    const handleOpenTKGM = () => {
        window.open(getTKGMUrl(), '_blank');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90%] md:max-w-4xl md:h-[90vh] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-[#6F3FFD] to-[#5B2FD4] p-6 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 opacity-10">
                                <MapPin className="w-32 h-32" />
                            </div>
                            <div className="relative z-10">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                            <FileText className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold">TKGM'den KML Nasıl Alınır?</h2>
                                            <p className="text-white/80 text-sm mt-1">Adım adım görsel rehber</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* Tapu Bilgileri Kartı */}
                                {tapuBilgileri && (tapuBilgileri.il || tapuBilgileri.ada) && (
                                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                                        <p className="text-xs text-white/70 mb-2 font-semibold uppercase tracking-wide">Sorgulanacak Parsel</p>
                                        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
                                            {tapuBilgileri.il && (
                                                <div>
                                                    <span className="text-white/70 block text-xs">İl</span>
                                                    <span className="font-bold">{tapuBilgileri.il}</span>
                                                </div>
                                            )}
                                            {tapuBilgileri.ilce && (
                                                <div>
                                                    <span className="text-white/70 block text-xs">İlçe</span>
                                                    <span className="font-bold">{tapuBilgileri.ilce}</span>
                                                </div>
                                            )}
                                            {tapuBilgileri.mahalle && (
                                                <div>
                                                    <span className="text-white/70 block text-xs">Mahalle</span>
                                                    <span className="font-bold">{tapuBilgileri.mahalle}</span>
                                                </div>
                                            )}
                                            {tapuBilgileri.ada && (
                                                <div>
                                                    <span className="text-white/70 block text-xs">Ada</span>
                                                    <span className="font-bold">{tapuBilgileri.ada}</span>
                                                </div>
                                            )}
                                            {tapuBilgileri.parsel && (
                                                <div>
                                                    <span className="text-white/70 block text-xs">Parsel</span>
                                                    <span className="font-bold">{tapuBilgileri.parsel}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Content - Scrollable */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">

                            {/* Quick Action Button */}
                            <div className="bg-gradient-to-br from-[#D2FF57] to-[#bfff2e] rounded-2xl p-6 shadow-md">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-[#121410] mb-2 flex items-center gap-2">
                                            <ExternalLink className="w-5 h-5" />
                                            Hızlı Başlangıç
                                        </h3>
                                        <p className="text-[#121410]/80 text-sm mb-4">
                                            TKGM Parsel Sorgulama sitesine git ve aşağıdaki adımları takip et.
                                        </p>
                                        <button
                                            onClick={handleOpenTKGM}
                                            className="bg-[#121410] text-white px-6 py-3 rounded-xl font-bold hover:bg-black transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            TKGM Sitesine Git (Yeni Sekmede)
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Step-by-Step Instructions */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-[#121410] flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-[#6F3FFD]" />
                                    Adım Adım Rehber
                                </h3>

                                {/* Step 1 */}
                                <StepCard
                                    number={1}
                                    title="İdari Penceresi"
                                    description="TKGM sitesinde 'İdari' sekmesine tıklayın."
                                    imagePath="/C:/Users/Sukrucan Cebeci/.gemini/antigravity/brain/32169aa8-67ee-44d1-b92a-580d3a314f29/tkgm_step1.png"
                                />

                                {/* Step 2 */}
                                <StepCard
                                    number={2}
                                    title="Tapu Bilgilerini Girin"
                                    description="İl, İlçe, Mahalle, Ada ve Parsel bilgilerini doldurun. Ardından 'Sorgula' butonuna tıklayın."
                                />

                                {/* Step 3 */}
                                <StepCard
                                    number={3}
                                    title="Haritada Parseli Görün"
                                    description="Sorgulama sonucunda parseliniz haritada işaretli olarak görünecektir."
                                    imagePath="/C:/Users/Sukrucan Cebeci/.gemini/antigravity/brain/32169aa8-67ee-44d1-b92a-580d3a314f29/tkgm_step2.png"
                                />

                                {/* Step 4 */}
                                <StepCard
                                    number={4}
                                    title="Özitelik Bilgisi Menüsü"
                                    description="Haritada işaretli parselin üzerine çift tıklayın. Açılan 'Öznitelik Bilgisi' penceresinde sağ üstteki 3 nokta menüsüne tıklayın."
                                    imagePath="/C:/Users/Sukrucan Cebeci/.gemini/antigravity/brain/32169aa8-67ee-44d1-b92a-580d3a314f29/tkgm_step3.png"
                                />

                                {/* Step 5 */}
                                <StepCard
                                    number={5}
                                    title="İndirme Seçeneği"
                                    description="Menüden 'İndir' seçeneğine tıklayın."
                                />

                                {/* Step 6 */}
                                <StepCard
                                    number={6}
                                    title="KML Formatını Seçin"
                                    description="Açılan dialog'da 'KML' seçeneğini seçin ve 'İndir' butonuna basın."
                                    imagePath="/C:/Users/Sukrucan Cebeci/.gemini/antigravity/brain/32169aa8-67ee-44d1-b92a-580d3a314f29/tkgm_step4.png"
                                />

                                {/* Step 7 */}
                                <StepCard
                                    number={7}
                                    title="KML Dosyası İndirildi"
                                    description="KML dosyası bilgisayarınıza indirilecektir. (Genellikle İndirilenler klasöründe)"
                                    icon={<Download className="w-6 h-6" />}
                                />

                                {/* Step 8 */}
                                <StepCard
                                    number={8}
                                    title="ExperiX'e Geri Dönün"
                                    description="Bu pencereyi kapatın ve ExperiX formuna geri dönün."
                                    icon={<CheckCircle2 className="w-6 h-6" />}
                                />

                                {/* Step 9 */}
                                <StepCard
                                    number={9}
                                    title="KML'i Yükleyin"
                                    description="'KML Yükle' butonuna tıklayın ve az önce indirdiğiniz KML dosyasını seçin."
                                    icon={<FileText className="w-6 h-6" />}
                                />

                                {/* Step 10 */}
                                <StepCard
                                    number={10}
                                    title="Otomatik Koordinat Doldurma"
                                    description="KML yüklendikten sonra enlem ve boylam bilgileri otomatik olarak doldurulacak ve harita önizlemesi görünecektir. ✨"
                                    icon={<MapPin className="w-6 h-6" />}
                                    highlight
                                />
                            </div>

                            {/* Tips Section */}
                            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl p-4">
                                <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                                    💡 İpuçları
                                </h4>
                                <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                                    <li>KML dosyası genellikle "tkgm-parsel-sorgu-sonuc-XXX.kml" şeklinde adlandırılır</li>
                                    <li>Dosya boyutu çok küçüktür (birkaç KB)</li>
                                    <li>Aynı KML'i birden fazla değerleme için kullanabilirsiniz</li>
                                    <li>Sorun yaşarsanız tarayıcınızı yenileyin ve tekrar deneyin</li>
                                </ul>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="border-t border-slate-200 p-4 bg-slate-50 flex items-center justify-between">
                            <p className="text-xs text-slate-500">
                                TKGM Parsel Sorgulama resmi devlet hizmetidir
                            </p>
                            <button
                                onClick={onClose}
                                className="px-6 py-2.5 bg-[#121410] text-white rounded-xl font-bold hover:bg-black transition-colors text-sm"
                            >
                                Anladım, Kapat
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

/**
 * Adım Kartı Component'i
 * 
 * Her bir adımı görsel veya ikon ile gösterir
 */
interface StepCardProps {
    number: number;
    title: string;
    description: string;
    imagePath?: string;
    icon?: React.ReactNode;
    highlight?: boolean;
}

function StepCard({ number, title, description, imagePath, icon, highlight }: StepCardProps) {
    return (
        <div className={`rounded-2xl border-2 overflow-hidden transition-all ${highlight
                ? 'border-[#D2FF57] bg-gradient-to-br from-[#D2FF57]/10 to-white shadow-lg'
                : 'border-slate-200 bg-white hover:border-[#6F3FFD]/30 hover:shadow-md'
            }`}>
            <div className="p-4">
                <div className="flex items-start gap-4">
                    {/* Step Number Badge */}
                    <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg ${highlight
                            ? 'bg-[#D2FF57] text-[#121410]'
                            : 'bg-[#6F3FFD] text-white'
                        }`}>
                        {number}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[#121410] mb-1">{title}</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
                    </div>

                    {/* Icon (if no image) */}
                    {!imagePath && icon && (
                        <div className="flex-shrink-0 text-[#6F3FFD]">
                            {icon}
                        </div>
                    )}
                </div>

                {/* Image */}
                {imagePath && (
                    <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                        <img
                            src={imagePath}
                            alt={title}
                            className="w-full h-auto"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
