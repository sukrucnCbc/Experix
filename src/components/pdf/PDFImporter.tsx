"use client";

import React, { useState, useCallback } from 'react';
import { Upload, FileText, CheckCircle, Loader2, X, File, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface UploadedFile {
    name: string;
    size: number;
    type: string;
}

interface ExtractedData {
    il: string;
    ilce: string;
    mahalle: string;
    ada: string;
    parsel: string;
    yuzolcumu: string;
    malik_adi: string;
    nitelik: string;
    mevkii?: string;
    serhler?: {
        yasal_tip: string;
        aciklama: string;
        tarih: string;
        yevmiye_no: string;
    }[];
}

interface PDFImporterProps {
    onExtractionComplete: (data: ExtractedData) => void;
}

export function PDFImporter({ onExtractionComplete }: PDFImporterProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<UploadedFile | null>(null);
    const [status, setStatus] = useState<'idle' | 'uploading' | 'processing' | 'completed'>('idle');
    const [progress, setProgress] = useState(0);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile && droppedFile.type === 'application/pdf') {
            processFile(droppedFile);
        } else {
            alert('Lütfen sadece PDF dosyası yükleyiniz.');
        }
    }, []);

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            processFile(e.target.files[0]);
        }
    };

    const processFile = (uploadedFile: File) => {
        setFile({
            name: uploadedFile.name,
            size: uploadedFile.size,
            type: uploadedFile.type
        });
        setStatus('uploading');

        // 1. Simüle edilmiş Upload
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            setProgress(p);

            if (p >= 100) {
                clearInterval(interval);
                setStatus('processing');
                startAIProcessing();
            }
        }, 50);
    };

    const startAIProcessing = () => {
        // 2. Simüle edilmiş AI İşleme (Mock Data from User Image)
        setTimeout(() => {
            const mockData: ExtractedData = {
                il: 'Amasya',
                ilce: 'Merkez',
                mahalle: 'Albayrak Köyü',
                ada: '119',
                parsel: '4',
                yuzolcumu: '16839.83',
                malik_adi: 'Ahmet Dur',
                nitelik: 'Tarla',
                mevkii: 'AKYAR MEVKİİ',
                serhler: [
                    {
                        yasal_tip: 'Beyan',
                        aciklama: 'YENİLEME VARDIR. ( Şablon: Yenileme Yapılacağının Belirtilmesi)',
                        tarih: '2006-10-05',
                        yevmiye_no: '5975'
                    }
                ]
            };

            setStatus('completed');
            onExtractionComplete(mockData);
        }, 2000); // 2 saniye bekle
    };

    const reset = () => {
        setFile(null);
        setStatus('idle');
        setProgress(0);
    };

    return (
        <div className="w-full">
            <AnimatePresence mode="wait">
                {status === 'idle' ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={`
              relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300
              ${isDragging ? 'border-blue-500 bg-blue-50 scale-[1.02]' : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'}
            `}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            accept=".pdf"
                            onChange={handleFileInput}
                        />

                        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm">
                            <Upload className="w-8 h-8" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">Tapu Belgesi Yükle</h3>
                        <p className="text-slate-500 mt-2 text-sm max-w-sm mx-auto">
                            PDF dosyasını buraya sürükleyin veya seçmek için tıklayın.
                            <br />
                            <span className="text-blue-600 font-medium">Yapay Zeka (AI)</span> verileri otomatik olarak çıkaracaktır.
                        </p>

                        <div className="flex items-center justify-center gap-2 mt-6">
                            <span className="px-3 py-1 bg-slate-100 text-slate-500 text-xs font-medium rounded-lg uppercase tracking-wider">.PDF</span>
                            <span className="px-3 py-1 bg-slate-100 text-slate-500 text-xs font-medium rounded-lg uppercase tracking-wider">Maks 10MB</span>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                    >
                        <div className="flex items-start justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-sm">{file?.name}</h4>
                                    <p className="text-xs text-slate-500">{(file?.size || 0) / 1024 > 1024 ? `${((file?.size || 0) / 1024 / 1024).toFixed(2)} MB` : `${((file?.size || 0) / 1024).toFixed(0)} KB`}</p>
                                </div>
                            </div>
                            {status !== 'processing' && status !== 'uploading' && (
                                <button onClick={reset} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-red-500 transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            )}
                        </div>

                        {/* Progress Section */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-sm font-medium">
                                <span className={`${status === 'completed' ? 'text-emerald-600' : 'text-blue-600'}`}>
                                    {status === 'uploading' && 'Dosya Yükleniyor...'}
                                    {status === 'processing' && 'AI Veri Analizi Yapılıyor...'}
                                    {status === 'completed' && 'Analiz Tamamlandı!'}
                                </span>
                                <span className="text-slate-500">{status === 'completed' ? '100%' : `${progress}%`}</span>
                            </div>

                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <motion.div
                                    className={`h-full rounded-full ${status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'}`}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${status === 'completed' ? 100 : progress}%` }}
                                    transition={{ duration: 0.5 }}
                                />
                            </div>

                            {/* AI Steps (Visual Fake) */}
                            <div className="grid grid-cols-3 gap-2 mt-4">
                                <ProcessingStep
                                    label="Belge Tanıma"
                                    state={progress > 30 ? 'done' : 'waiting'}
                                    current={progress <= 30}
                                />
                                <ProcessingStep
                                    label="Metin Çıkarma"
                                    state={status === 'processing' || status === 'completed' ? 'done' : 'waiting'}
                                    current={progress > 30 && status === 'uploading'}
                                />
                                <ProcessingStep
                                    label="Veri Yapılandırma"
                                    state={status === 'completed' ? 'done' : 'waiting'}
                                    current={status === 'processing'}
                                />
                            </div>

                            {status === 'completed' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-3"
                                >
                                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-bold text-emerald-900">8 Veri Başarıyla Çıkarıldı</p>
                                        <p className="text-xs text-emerald-700 mt-1">Tapu bilgileri form alanlarına otomatik olarak dolduruldu. Lütfen kontrol ediniz.</p>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ProcessingStep({ label, state, current }: { label: string, state: 'waiting' | 'done', current: boolean }) {
    return (
        <div className={`p-2 rounded-lg text-center transition-colors border ${state === 'done' ? 'bg-blue-50 border-blue-100 text-blue-700' :
            current ? 'bg-amber-50 border-amber-100 text-amber-700 animate-pulse' :
                'bg-slate-50 border-slate-100 text-slate-400'
            }`}>
            <div className="flex flex-col items-center gap-1">
                {state === 'done' ? <CheckCircle className="w-4 h-4" /> :
                    current ? <Loader2 className="w-4 h-4 animate-spin" /> :
                        <div className="w-4 h-4 rounded-full border-2 border-slate-300" />}
                <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
            </div>
        </div>
    )
}
