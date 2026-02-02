"use client";

import React, { useState } from 'react';
import { useForm, useFieldArray, Control, UseFormRegister, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FileText, MapPin, FileCheck, Save, ArrowRight, Sparkles, Building2, Landmark, ChevronLeft, Plus, Minus, Trash2, Globe, Check, Edit3, Search, X } from 'lucide-react';
import { TextInput, SelectInput, DateInput, TextareaInput, NumberInput, CheckboxGroup, RadioGroup } from '@/components/forms/FormInputs';
import { PDFImporter } from '@/components/pdf/PDFImporter';
import { motion, AnimatePresence } from 'framer-motion';
import { valuationSchema, ValuationFormValues } from '@/lib/schemas/valuation';
import { CITIES, DISTRICTS, DEFAULT_DISTRICTS } from '@/lib/constants/locations';
import { BANK_GROUPS } from '@/lib/constants/banks';
import { ProgressBar, CompletionCircle } from '@/components/ui/ProgressIndicators';
import { TKGMHelpModal } from '@/components/ui/TKGMHelpModal';

const OLUMLU_FAKTORLER = [
    "Tarla üzerinde ekili ürün olması",
    "Ana yola yakın konumda olması",
    "Tapu tek malikli olması, hissedarsız olması",
    "Arazi yapısının düz ve hafif eğimli olması",
    "Köy yerleşik alanına ve ana ulaşım yoluna yakın mesafede konumlu olması",
    "Parselin iki cephesinin kadastral yol ile sınırlı olması",
    "Toplulaştırmanın tamamlanmış olması",
    "Ulaşım sorunu bulunmuyor olması",
    "Kadastral yola cephesinin bulunması",
    "Aktif olarak kullanılan bir arazi olması",
    "Köy yerleşim alanına yakın konumda olması",
    "Şehir merkezine yakın konumda olması",
    "Ulaşılabilirliğinin iyi olması"
];

const OLUMSUZ_FAKTORLER = [
    "Şehir merkezine uzak konumda olması",
    "Köy yerleşim alanına uzak konumda olması",
    "Ulaşılabilirliğinin zor olması",
    "Kadastral yola cephesinin bulunmaması",
    "Eğimli arazi yapısına sahip olması",
    "Belirli bir alıcı kitlesine hitap ediyor olması",
    "Aktif olarak kullanılmıyor olması",
    "Taşınmazın hisseli olması",
    "Alıcı kitlesinin köy ve çevre köy halkı ile sınırlı olması",
    "Parselin tarımsal olarak kullanımının uygun olmaması"
];

const STEPS = [
    { id: 1, title: 'Talep ve Belge', label: 'Talep Bilgileri' },
    { id: 2, title: 'Tapu Kayıtları', label: 'Tapu Sicil' },
    { id: 3, title: 'Çevre ve Konum', label: 'Adres & Çevre' },
    { id: 4, title: 'Yasal Durum', label: 'Kurum İnceleme' },
    { id: 5, title: 'Emsal Bilgileri', label: 'Emsal Bilgileri' },
    { id: 6, title: 'Değerleme Bilgileri', label: 'Değerleme Bilgileri' },
    { id: 7, title: 'Değerleme', label: 'Analiz & Sonuç' },
];


/**
 * Her bir Tapu Kaydı için genişleyebilir alt bileşen
 */
function TapuRecord({
    index,
    control,
    register,
    watch,
    setValue,
    remove,
    getDistrictsForCity,
    aiFilledFields,
    isTarla
}: {
    index: number;
    control: Control<ValuationFormValues>;
    register: UseFormRegister<ValuationFormValues>;
    watch: UseFormWatch<ValuationFormValues>;
    setValue: UseFormSetValue<ValuationFormValues>;
    remove: (index: number) => void;
    getDistrictsForCity: (city: string) => any;
    aiFilledFields: Record<string, boolean>;
    isTarla: boolean;
}) {
    const { fields: serhFields, append: appendSerh, remove: removeSerh } = useFieldArray({
        control,
        name: `tapu_kayitlari.${index}.serhler` as any
    });

    const { fields: rehinFields, append: appendRehin, remove: removeRehin } = useFieldArray({
        control,
        name: `tapu_kayitlari.${index}.rehinler` as any
    });

    const tapuIl = watch(`tapu_kayitlari.${index}.il` as any);

    return (
        <div className="mb-10 pb-10 border-b border-slate-100 last:border-0 last:mb-0 last:pb-0">
            <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold text-[#121410] bg-[#F3F5F7] px-4 py-1.5 rounded-xl text-sm">Tapu #{index + 1}</h4>
                {index > 0 && (
                    <button
                        type="button"
                        onClick={() => remove(index)}
                        className="text-red-500 hover:text-red-600 transition-colors flex items-center gap-1.5 text-sm font-bold"
                    >
                        <Trash2 className="w-4 h-4" /> Kaydı Sil
                    </button>
                )}
            </div>

            <div className={`grid grid-cols-1 md:grid-cols-${isTarla ? '4' : '3'} gap-6 mb-6`}>
                <SelectInput label="İl" options={CITIES} registration={register(`tapu_kayitlari.${index}.il` as any)} filledByAI={aiFilledFields[`tapu_kayitlari.${index}.il`]} />
                <SelectInput label="İlçe" options={getDistrictsForCity(tapuIl)} registration={register(`tapu_kayitlari.${index}.ilce` as any)} filledByAI={aiFilledFields[`tapu_kayitlari.${index}.ilce`]} />
                <TextInput label={isTarla ? "Köy / Mahalle" : "Mahalle"} registration={register(`tapu_kayitlari.${index}.mahalle` as any)} filledByAI={aiFilledFields[`tapu_kayitlari.${index}.mahalle`]} />
                {isTarla && <TextInput label="Mevkii" registration={register(`tapu_kayitlari.${index}.mevkii` as any)} filledByAI={aiFilledFields[`tapu_kayitlari.${index}.mevkii`]} />}
                <TextInput label={isTarla ? "Ada Numarası" : "Ada"} registration={register(`tapu_kayitlari.${index}.ada` as any)} filledByAI={aiFilledFields[`tapu_kayitlari.${index}.ada`]} />
                <TextInput label={isTarla ? "Parsel Numarası" : "Parsel"} registration={register(`tapu_kayitlari.${index}.parsel` as any)} filledByAI={aiFilledFields[`tapu_kayitlari.${index}.parsel`]} />
                <NumberInput label="Yüzölçümü" registration={register(`tapu_kayitlari.${index}.yuzolcumu` as any)} suffix="m²" filledByAI={aiFilledFields[`tapu_kayitlari.${index}.yuzolcumu`]} />
                <TextInput label="Ana Taşınmaz Niteliği" registration={register(`tapu_kayitlari.${index}.ana_tasinmaz_niteligi` as any)} filledByAI={aiFilledFields[`tapu_kayitlari.${index}.ana_tasinmaz_niteligi`]} />
            </div>

            {isTarla && (
                <div className="space-y-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <TextareaInput label="Cephe / Kenar" registration={register(`tapu_kayitlari.${index}.cephe_kenar` as any)} placeholder="Cephe/kenar bilgilerini giriniz..." />
                        <TextareaInput label="Tarla Özellik Diğer" registration={register(`tapu_kayitlari.${index}.tarla_ozellik_diger` as any)} placeholder="Diğer tarla özelliklerini giriniz..." />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-5 bg-[#F9FAFB] rounded-3xl border border-slate-100">
                        <RadioGroup
                            label="Kadastral Cephe"
                            registration={register(`tapu_kayitlari.${index}.kadastral_cephe` as any)}
                            options={[{ label: 'Evet', value: true }, { label: 'Hayır', value: false }]}
                        />
                        <RadioGroup
                            label="Sulama İmkanı"
                            registration={register(`tapu_kayitlari.${index}.sulama_imkani` as any)}
                            options={[{ label: 'Evet', value: true }, { label: 'Hayır', value: false }]}
                        />
                        <RadioGroup
                            label="Yapı Var mı"
                            registration={register(`tapu_kayitlari.${index}.parsel_uzerinde_yapi` as any)}
                            options={[{ label: 'Evet', value: true }, { label: 'Hayır', value: false }]}
                        />
                        <RadioGroup
                            label="Ürün Var mı"
                            registration={register(`tapu_kayitlari.${index}.parsel_uzerinde_urun` as any)}
                            options={[{ label: 'Evet', value: true }, { label: 'Hayır', value: false }]}
                        />
                    </div>

                    <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <label className="block text-sm font-black text-[#121410] uppercase tracking-wider opacity-80">Tarla Bilgi Taslağı Oluşturucu</label>
                            <button
                                type="button"
                                onClick={() => {
                                    const current = watch(`tapu_kayitlari.${index}.tarla_metin_taslaklari` as any) || [];
                                    setValue(`tapu_kayitlari.${index}.tarla_metin_taslaklari` as any, [...current, '']);
                                }}
                                className="text-xs font-bold text-[#6F3FFD] hover:underline flex items-center gap-1"
                            >
                                <Plus className="w-3 h-3" /> Yeni Taslak Ekle
                            </button>
                        </div>

                        <div className="relative overflow-hidden">
                            {!watch(`tapu_kayitlari.${index}.tarla_taslak_onaylandi` as any) ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-amber-50/40 p-6 rounded-2xl border border-amber-100 mb-6 relative group"
                                >
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-4 text-sm font-medium text-slate-800 leading-relaxed">
                                        <div className="min-w-[150px]">
                                            <SelectInput
                                                label="İlçe"
                                                options={getDistrictsForCity(tapuIl)}
                                                registration={register(`tapu_kayitlari.${index}.tarla_taslak_ilce` as any)}
                                                className="!mb-0"
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.tarla_taslak_ilce`]}
                                            />
                                        </div>
                                        <span>İlçesinde yeter gelirli arazi büyüklüğü sulu arazide</span>
                                        <div className="w-24">
                                            <TextInput
                                                label=""
                                                registration={register(`tapu_kayitlari.${index}.tarla_taslak_sulu` as any)}
                                                placeholder="75.000"
                                                className="!mb-0 bg-white"
                                            />
                                        </div>
                                        <span>m², kuru arazide</span>
                                        <div className="w-24">
                                            <TextInput
                                                label=""
                                                registration={register(`tapu_kayitlari.${index}.tarla_taslak_kuru` as any)}
                                                placeholder="170.000"
                                                className="!mb-0 bg-white"
                                            />
                                        </div>
                                        <span>m², dikili</span>
                                        <div className="w-24">
                                            <TextInput
                                                label=""
                                                registration={register(`tapu_kayitlari.${index}.tarla_taslak_dikili` as any)}
                                                placeholder="10.000"
                                                className="!mb-0 bg-white"
                                            />
                                        </div>
                                        <span>m², örtü altı arazide</span>
                                        <div className="w-24">
                                            <TextInput
                                                label=""
                                                registration={register(`tapu_kayitlari.${index}.tarla_taslak_ortu_alti` as any)}
                                                placeholder="3.000"
                                                className="!mb-0 bg-white"
                                            />
                                        </div>
                                        <span>m² olarak belirlenmiştir.</span>

                                        <button
                                            type="button"
                                            onClick={() => setValue(`tapu_kayitlari.${index}.tarla_taslak_onaylandi` as any, true)}
                                            className="ml-auto px-6 py-2 bg-[#121410] text-white rounded-xl text-xs font-bold hover:bg-black transition-all flex items-center gap-2 shadow-sm"
                                        >
                                            <Check className="w-3.5 h-3.5 text-[#D2FF57]" /> Taslağı Onayla
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.98 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-white p-6 rounded-2xl border-2 border-[#D2FF57]/30 border-l-[6px] border-l-[#D2FF57] mb-6 shadow-sm flex justify-between items-start gap-4 group"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-[#D2FF57]" />
                                            <span className="text-[10px] font-black text-[#121410]/40 uppercase tracking-widest">Onaylanmış Metin</span>
                                        </div>
                                        <p className="text-sm font-bold text-[#121410] leading-relaxed italic">
                                            {watch(`tapu_kayitlari.${index}.tarla_taslak_ilce` as any)} İlçesinde yeter gelirli arazi büyüklüğü
                                            sulu arazide {watch(`tapu_kayitlari.${index}.tarla_taslak_sulu` as any) || '0'} m²,
                                            kuru arazide {watch(`tapu_kayitlari.${index}.tarla_taslak_kuru` as any) || '0'} m²,
                                            dikili {watch(`tapu_kayitlari.${index}.tarla_taslak_dikili` as any) || '0'} m²,
                                            örtü altı arazide {watch(`tapu_kayitlari.${index}.tarla_taslak_ortu_alti` as any) || '0'} m² olarak belirlenmiştir.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setValue(`tapu_kayitlari.${index}.tarla_taslak_onaylandi` as any, false)}
                                        className="p-2 text-slate-400 hover:text-[#6F3FFD] hover:bg-[#6F3FFD]/5 rounded-lg transition-all"
                                        title="Taslağı Düzenle"
                                    >
                                        <Edit3 className="w-4 h-4" />
                                    </button>
                                </motion.div>
                            )}
                        </div>

                        {/* Ek Metin Taslakları (User defined) */}
                        <div className="space-y-3">
                            {(watch(`tapu_kayitlari.${index}.tarla_metin_taslaklari` as any) || []).map((_: any, tIndex: number) => (
                                <div key={tIndex} className="flex gap-2 items-start">
                                    <div className="flex-1">
                                        <TextareaInput
                                            label={`Ek Taslak #${tIndex + 1}`}
                                            registration={register(`tapu_kayitlari.${index}.tarla_metin_taslaklari.${tIndex}` as any)}
                                            placeholder="Özel taslak metninizi buraya yazınız..."
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const current = watch(`tapu_kayitlari.${index}.tarla_metin_taslaklari` as any);
                                            setValue(`tapu_kayitlari.${index}.tarla_metin_taslaklari` as any, current.filter((_: any, i: number) => i !== tIndex));
                                        }}
                                        className="mt-8 p-2 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="flex flex-col md:flex-row items-end gap-6 pt-4 border-t border-slate-50">
                <div className="flex flex-1 gap-3 w-full">
                    <button
                        type="button"
                        onClick={() => appendSerh({ yasal_tip: 'Beyan', aciklama: '', tarih: '', yevmiye_no: '' })}
                        className="flex-1 h-[46px] px-4 bg-[#F3F5F7] hover:bg-[#6F3FFD] hover:text-white text-[#121410] rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border border-slate-200"
                    >
                        <Plus className="w-3.5 h-3.5" /> Beyan/Şerh Ekle
                    </button>

                    <button
                        type="button"
                        onClick={() => appendRehin({ yasal_tip: 'Rehin', banka_adi: '', tutar: '', derece: '', tarih: '', yevmiye_no: '' })}
                        className="flex-1 h-[46px] px-4 bg-[#F3F5F7] hover:bg-[#E91E63] hover:text-white text-[#121410] rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border border-slate-200"
                    >
                        <Plus className="w-3.5 h-3.5" /> Rehin Ekle
                    </button>
                </div>
            </div>

            {/* Beyanlar Bölümü */}
            <AnimatePresence>
                {serhFields.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 overflow-hidden"
                    >
                        <div className="bg-[#F9FAFB] p-5 rounded-2xl border border-slate-100">
                            <h5 className="text-xs font-bold text-[#6F3FFD] uppercase tracking-wider mb-4 flex items-center gap-2">
                                <div className="w-1.5 h-4 bg-[#6F3FFD] rounded-full" /> Beyan/Serh/Haciz Bilgileri
                            </h5>
                            <div className="space-y-3">
                                {serhFields.map((field, sIndex) => (
                                    <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="md:col-span-2">
                                            <SelectInput
                                                label="Yasal Tip"
                                                options={['Beyan', 'Serh', 'Icra Haciz', 'Kamu Haciz', 'Diger']}
                                                registration={register(`tapu_kayitlari.${index}.serhler.${sIndex}.yasal_tip` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.serhler.${sIndex}.yasal_tip`]}
                                            />
                                        </div>
                                        <div className="md:col-span-4">
                                            <TextInput
                                                label="Acıklama"
                                                registration={register(`tapu_kayitlari.${index}.serhler.${sIndex}.aciklama` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.serhler.${sIndex}.aciklama`]}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <DateInput
                                                label="Tarih"
                                                registration={register(`tapu_kayitlari.${index}.serhler.${sIndex}.tarih` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.serhler.${sIndex}.tarih`]}
                                            />
                                        </div>
                                        <div className="md:col-span-3">
                                            <TextInput
                                                label="Yevmiye no"
                                                registration={register(`tapu_kayitlari.${index}.serhler.${sIndex}.yevmiye_no` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.serhler.${sIndex}.yevmiye_no`]}
                                            />
                                        </div>
                                        <div className="md:col-span-1 flex justify-center">
                                            <button
                                                type="button"
                                                onClick={() => removeSerh(sIndex)}
                                                className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-all mb-0.5"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Rehinler Bölümü */}
            <AnimatePresence>
                {rehinFields.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 overflow-hidden"
                    >
                        <div className="bg-[#F9FAFB] p-5 rounded-2xl border border-slate-100">
                            <h5 className="text-xs font-bold text-[#E91E63] uppercase tracking-wider mb-4 flex items-center gap-2">
                                <div className="w-1.5 h-4 bg-[#E91E63] rounded-full" /> Rehin/İpotek Bilgileri
                            </h5>
                            <div className="space-y-3">
                                {rehinFields.map((field, rIndex) => (
                                    <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="md:col-span-2">
                                            <SelectInput
                                                label="Yasal Tip"
                                                options={['Rehin', 'Ipotek', 'Banka Rehni', 'Kamu Rehni', 'Diger']}
                                                registration={register(`tapu_kayitlari.${index}.rehinler.${rIndex}.yasal_tip` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.rehinler.${rIndex}.yasal_tip`]}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <TextInput
                                                label="Banka"
                                                registration={register(`tapu_kayitlari.${index}.rehinler.${rIndex}.banka_adi` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.rehinler.${rIndex}.banka_adi`]}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <TextInput
                                                label="Tutar"
                                                registration={register(`tapu_kayitlari.${index}.rehinler.${rIndex}.tutar` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.rehinler.${rIndex}.tutar`]}
                                            />
                                        </div>
                                        <div className="md:col-span-1">
                                            <TextInput
                                                label="Der."
                                                registration={register(`tapu_kayitlari.${index}.rehinler.${rIndex}.derece` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.rehinler.${rIndex}.derece`]}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <DateInput
                                                label="Tarih"
                                                registration={register(`tapu_kayitlari.${index}.rehinler.${rIndex}.tarih` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.rehinler.${rIndex}.tarih`]}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <TextInput
                                                label="Yevmiye"
                                                registration={register(`tapu_kayitlari.${index}.rehinler.${rIndex}.yevmiye_no` as any)}
                                                filledByAI={aiFilledFields[`tapu_kayitlari.${index}.rehinler.${rIndex}.yevmiye_no`]}
                                            />
                                        </div>
                                        <div className="md:col-span-1 flex justify-center">
                                            <button
                                                type="button"
                                                onClick={() => removeRehin(rIndex)}
                                                className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-all mb-0.5"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function NewValuationPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [extractedData, setExtractedData] = useState<any>(null);
    const [isTKGMHelpOpen, setIsTKGMHelpOpen] = useState(false);
    const [aiFilledFields, setAiFilledFields] = useState<Record<string, boolean>>({});
    const [olumluSearch, setOlumluSearch] = useState('');
    const [olumsuzSearch, setOlumsuzSearch] = useState('');

    const toggleFaktor = (name: 'olumlu_faktorler' | 'olumsuz_faktorler', value: string) => {
        const current = watch(name) || [];
        if (current.includes(value)) {
            setValue(name, current.filter((v: string) => v !== value));
        } else {
            setValue(name, [...current, value]);
        }
    };

    const methods = useForm<ValuationFormValues>({
        resolver: zodResolver(valuationSchema) as any,
        mode: 'onChange',
        defaultValues: {
            talep_tarihi: new Date().toISOString().split('T')[0],
            son_teslim_tarihi: '',
            talep_tipi: 'Tekli',
            tapu_turu: 'Arsa_Tarla',
            musteri_adi: '',
            banka_adi: '',
            il: '',
            ilce: '',
            mahalle: '',
            tapu_kayitlari: [{
                il: '', ilce: '', mahalle: '', ada: '', parsel: '', yuzolcumu: '',
                serhler: [], rehinler: [], tarla_metin_taslaklari: [],
                tarla_taslak_ilce: '', tarla_taslak_sulu: '', tarla_taslak_kuru: '', tarla_taslak_dikili: '', tarla_taslak_ortu_alti: ''
            }],
            yasal_notlar: '',
            yasal_not_taslaklari: [],
            bolge_ozellikleri: [
                { id: '1', text: 'Bölge yapılaşmanın az olduğu bir bölgede özelliği göstermektedir.', isActive: true },
                { id: '2', text: 'Yakın çevresinde taşınmaza benzer özellikler gösteren birçok ekilebilir tarım arazisi bulunmaktadır.', isActive: false },
                { id: '3', text: 'köyün ekonomisi genellikle tarım ve hayvancılığı dayanmaktadır.', isActive: false },
                { id: '4', text: 'taşınmaza özel araçlar ile ulaşım sağlanılmaktadır.', isActive: false },
                { id: '5', text: 'bölge geneli sulu/susuz tarım arazilerinden oluşmaktadır.', isActive: false },
                { id: '6', text: 'bölge halkı geçimini genellikle hayvancılıkla ve tarımla sağlamaktadır.', isActive: false },
                { id: '7', text: 'bölgede yapılaşma köy yerleşik alanı içerisinde 1-2 katlı müstakil konutlar şeklindedir.', isActive: false },
                { id: '8', text: 'ulaşım hususi ve toplu taşıma araçları sağlanabilmekte olup, ulaşım sorunu yoktur.', isActive: false },
            ],
            satis_kabiliyeti_tab: 'satis_kabiliyeti',
            degerleme_detay_tab: 'detay',
            olumlu_faktorler: [],
            olumsuz_faktorler: []
        }
    });

    const { register, handleSubmit, setValue, watch, control, formState: { errors, dirtyFields } } = methods;

    const totalFieldsEstimate = 30;
    const completedFieldsCount = Object.keys(dirtyFields).length;

    const { fields: tapuFields, append: appendTapu, remove: removeTapu } = useFieldArray({
        control,
        name: "tapu_kayitlari"
    });

    const { fields: bolgeFields, append: appendBolge, remove: removeBolge, update: updateBolge } = useFieldArray({
        control,
        name: "bolge_ozellikleri"
    });

    const tapuTuru = watch('tapu_turu');
    const isKatMulkiyeti = tapuTuru === 'Kat_Mulkiyeti' || tapuTuru === 'Kat_Irtifaki';
    const currentIl = watch('il');
    const talepNo = watch('talep_no') || 'SN-' + Math.floor(Math.random() * 10000); // Demo amaçlı rastgele no
    const yasalNotTaslaklari = watch('yasal_not_taslaklari') || [];
    const [activeLegalTab, setActiveLegalTab] = useState<'notes' | 'templates'>('notes');
    const [newTemplate, setNewTemplate] = useState('');

    const getDistrictsForCity = (city: string) => DISTRICTS[city] || DEFAULT_DISTRICTS;

    const isTarla = tapuTuru === 'Arsa_Tarla' || (extractedData?.nitelik && extractedData.nitelik.toLowerCase().includes('tarla')) || tapuFields.some((f: any) => f.ana_tasinmaz_niteligi?.toLowerCase().includes('tarla'));

    const handleDataExtraction = (data: any) => {
        setExtractedData(data);
        const filled: Record<string, boolean> = { ...aiFilledFields };

        setValue('il', data.il); filled['il'] = true;
        setValue('ilce', data.ilce); filled['ilce'] = true;
        setValue('mahalle', data.mahalle); filled['mahalle'] = true;

        if (tapuFields.length > 0) {
            setValue(`tapu_kayitlari.0.il`, data.il); filled[`tapu_kayitlari.0.il`] = true;
            setValue(`tapu_kayitlari.0.ilce`, data.ilce); filled[`tapu_kayitlari.0.ilce`] = true;
            setValue(`tapu_kayitlari.0.tarla_taslak_ilce`, data.ilce);
            setValue(`tapu_kayitlari.0.mahalle`, data.mahalle); filled[`tapu_kayitlari.0.mahalle`] = true;
            setValue(`tapu_kayitlari.0.ada`, data.ada); filled[`tapu_kayitlari.0.ada`] = true;
            setValue(`tapu_kayitlari.0.parsel`, data.parsel); filled[`tapu_kayitlari.0.parsel`] = true;
            setValue(`tapu_kayitlari.0.yuzolcumu`, data.yuzolcumu); filled[`tapu_kayitlari.0.yuzolcumu`] = true;
            setValue(`tapu_kayitlari.0.mevkii`, data.mevkii); filled[`tapu_kayitlari.0.mevkii`] = true;
            setValue(`tapu_kayitlari.0.ana_tasinmaz_niteligi`, data.nitelik); filled[`tapu_kayitlari.0.ana_tasinmaz_niteligi`] = true;
            setValue(`tapu_kayitlari.0.tarla_taslak_ilce`, data.ilce); filled[`tapu_kayitlari.0.tarla_taslak_ilce`] = true;

            if (data.serhler && data.serhler.length > 0) {
                setValue(`tapu_kayitlari.0.serhler`, data.serhler);
                data.serhler.forEach((_: any, idx: number) => {
                    filled[`tapu_kayitlari.0.serhler.${idx}.yasal_tip`] = true;
                    filled[`tapu_kayitlari.0.serhler.${idx}.aciklama`] = true;
                    filled[`tapu_kayitlari.0.serhler.${idx}.tarih`] = true;
                    filled[`tapu_kayitlari.0.serhler.${idx}.yevmiye_no`] = true;
                });
            }

            if (data.rehinler && data.rehinler.length > 0) {
                setValue(`tapu_kayitlari.0.rehinler`, data.rehinler);
                data.rehinler.forEach((_: any, idx: number) => {
                    filled[`tapu_kayitlari.0.rehinler.${idx}.yasal_tip`] = true;
                    filled[`tapu_kayitlari.0.rehinler.${idx}.banka_adi`] = true;
                    filled[`tapu_kayitlari.0.rehinler.${idx}.tutar`] = true;
                    filled[`tapu_kayitlari.0.rehinler.${idx}.derece`] = true;
                    filled[`tapu_kayitlari.0.rehinler.${idx}.tarih`] = true;
                    filled[`tapu_kayitlari.0.rehinler.${idx}.yevmiye_no`] = true;
                });
            }
        }
        setValue('musteri_adi', data.malik_adi); filled['musteri_adi'] = true;

        setAiFilledFields(filled);
    };

    const nextStep = () => {
        if (currentStep < STEPS.length - 1) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setCurrentStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setCurrentStep(prev => prev - 1);
        }
    };

    const onSubmit = (data: ValuationFormValues) => {
        console.log('Form Submitted:', data);
        alert('Rapor başarıyla kaydedildi!');
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        <div className="xl:col-span-1 space-y-6">
                            <div className="bg-white p-6 rounded-[32px] shadow-sm border border-slate-100 relative overflow-hidden min-h-[400px]">
                                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                                    <Sparkles className="w-32 h-32 text-[#6F3FFD]" />
                                </div>
                                <h3 className="font-bold text-[#121410] mb-6 flex items-center gap-3 text-lg">
                                    <div className="w-10 h-10 rounded-xl bg-[#F3F5F7] flex items-center justify-center text-[#6F3FFD]">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    Belge Yükleme
                                </h3>
                                <div className="bg-[#F9FAFB] rounded-2xl p-4 border border-slate-100 border-dashed">
                                    <PDFImporter onExtractionComplete={handleDataExtraction} />
                                </div>
                                {extractedData && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-6 p-5 bg-gradient-to-br from-[#F3F5F7] to-white rounded-3xl border border-slate-100 shadow-sm"
                                    >
                                        <h4 className="text-sm font-bold text-[#6F3FFD] mb-4 flex items-center gap-2">
                                            <Sparkles className="w-4 h-4" />AI Tespitleri
                                        </h4>
                                        <div className="space-y-3 text-xs">
                                            <div className="flex justify-between items-center py-2 border-b border-slate-100">
                                                <span className="text-[#8A8A8A]">Nitelik</span>
                                                <span className="font-bold text-[#121410]">{extractedData.nitelik || '-'}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </div>

                        <div className="xl:col-span-2 bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 uppercase-inputs">
                            <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-50">
                                <h3 className="text-xl font-bold text-[#121410] flex items-center gap-2">
                                    <div className="w-1.5 h-6 bg-[#D2FF57] rounded-full" />
                                    Talep Detayları
                                </h3>
                                <div className="bg-[#F3F5F7] px-4 py-2 rounded-2xl border border-slate-100 flex flex-col items-end">
                                    <span className="text-[10px] font-bold text-[#8A8A8A] uppercase tracking-widest block mb-0.5">Talep Numarası</span>
                                    <span className="text-sm font-black text-[#121410]">{talepNo}</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="md:col-span-2">
                                    <TextInput label="Müşteri / Malik Adı" registration={register('musteri_adi')} error={errors.musteri_adi} placeholder="Müşteri ismini giriniz..." filledByAI={aiFilledFields['musteri_adi']} />
                                </div>

                                <SelectInput label="Banka Adı" options={BANK_GROUPS} registration={register('banka_adi')} />
                                <SelectInput label="Talep Tipi" options={['Tekli', 'Coklu']} registration={register('talep_tipi')} />

                                <DateInput label="Talep Tarihi" registration={register('talep_tarihi')} error={errors.talep_tarihi} />
                                <DateInput label="Son Teslim Tarihi" registration={register('son_teslim_tarihi')} />

                                <div className="md:col-span-2 grid grid-cols-3 gap-4 bg-[#F9FAFB] p-6 rounded-[24px] border border-slate-100">
                                    <div className="col-span-3 mb-2">
                                        <h4 className="text-xs font-bold text-[#8A8A8A] uppercase tracking-wider">Lokasyon Kapsamı</h4>
                                    </div>
                                    <SelectInput label="İl" options={CITIES} registration={register('il')} error={errors.il} filledByAI={aiFilledFields['il']} />
                                    <SelectInput label="İlçe" options={getDistrictsForCity(currentIl)} registration={register('ilce')} error={errors.ilce} filledByAI={aiFilledFields['ilce']} />
                                    <TextInput label="Mahalle" registration={register('mahalle')} error={errors.mahalle} filledByAI={aiFilledFields['mahalle']} />
                                </div>

                                <SelectInput
                                    label="Tapu Türü"
                                    options={[{ label: 'Arsa / Tarla', value: 'Arsa_Tarla' }, { label: 'Kat Mülkiyeti', value: 'Kat_Mulkiyeti' }, { label: 'Kat İrtifakı', value: 'Kat_Irtifaki' }]}
                                    registration={register('tapu_turu')}
                                />

                                <div className="relative">
                                    <TextInput label="Atanan Uzman" registration={register('uzman_adi')} placeholder="Uzman ata..." />
                                    <button
                                        type="button"
                                        onClick={() => setValue('uzman_adi', 'Şükrücan Cebeci')}
                                        className="absolute top-[34px] right-3 text-[10px] font-bold text-[#121410] bg-white px-3 py-1.5 rounded-lg border border-slate-200 uppercase hover:bg-[#D2FF57] transition-all hover:border-[#D2FF57] shadow-sm"
                                    >
                                        + Bana Ata
                                    </button>
                                </div>

                                {isKatMulkiyeti && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="md:col-span-2 grid grid-cols-3 gap-4 bg-[#6F3FFD]/5 p-6 rounded-[24px] border border-[#6F3FFD]/10"
                                    >
                                        <div className="col-span-3 mb-2">
                                            <h4 className="text-xs font-bold text-[#6F3FFD] uppercase tracking-wider">Bağımsız Bölüm Detayları</h4>
                                        </div>
                                        <TextInput label="Blok" registration={register('request_blok_no')} />
                                        <TextInput label="Kat" registration={register('request_kat_no')} />
                                        <TextInput label="Bağımsız Bölüm" registration={register('request_bb_no')} />
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </div>
                );

            case 1:
                return (
                    <div className="space-y-8">
                        {/* Tapu Kayıtları Kartı */}
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-bold text-[#121410] flex items-center gap-2">
                                    <div className={`w-1.5 h-6 ${isTarla ? 'bg-[#4CAF50]' : 'bg-[#6F3FFD]'} rounded-full`} />
                                    {isTarla ? 'Tarla Bilgileri' : 'Tapu Sicil Bilgileri'}
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => appendTapu({
                                        il: '', ilce: '', mahalle: '', ada: '', parsel: '', yuzolcumu: '',
                                        serhler: [], rehinler: [], tarla_metin_taslaklari: [],
                                        ana_tasinmaz_niteligi: isTarla ? 'Tarla' : '',
                                        tarla_taslak_ilce: watch('ilce') || '',
                                        tarla_taslak_sulu: '',
                                        tarla_taslak_kuru: '',
                                        tarla_taslak_dikili: '',
                                        tarla_taslak_ortu_alti: ''
                                    } as any)}
                                    className="text-sm font-bold text-[#121410] bg-[#D2FF57] px-6 py-2.5 rounded-xl hover:bg-[#bfff2e] shadow-sm hover:shadow transition-all flex items-center gap-2"
                                >
                                    <Plus className="w-4 h-4" /> Yeni Tapu Kaydı Ekle
                                </button>
                            </div>

                            <div className="space-y-0">
                                {tapuFields.map((field, index) => (
                                    <TapuRecord
                                        key={field.id}
                                        index={index}
                                        control={control}
                                        register={register}
                                        watch={watch}
                                        setValue={setValue}
                                        remove={removeTapu}
                                        getDistrictsForCity={getDistrictsForCity}
                                        aiFilledFields={aiFilledFields}
                                        isTarla={isTarla}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Yasal Notlar & Taslaklar Kartı (Global) */}
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <div className="flex border-b border-slate-100 mb-6 font-bold">
                                <button
                                    type="button"
                                    onClick={() => setActiveLegalTab('notes')}
                                    className={`px-6 py-3 text-sm transition-all border-b-2 ${activeLegalTab === 'notes' ? 'border-[#6F3FFD] text-[#6F3FFD]' : 'border-transparent text-[#8A8A8A] hover:text-[#121410]'}`}
                                >
                                    Genel Yasal Notlar
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setActiveLegalTab('templates')}
                                    className={`px-6 py-3 text-sm transition-all border-b-2 ${activeLegalTab === 'templates' ? 'border-[#6F3FFD] text-[#6F3FFD]' : 'border-transparent text-[#8A8A8A] hover:text-[#121410]'}`}
                                >
                                    Yasal Not Taslakları
                                </button>
                            </div>

                            {activeLegalTab === 'notes' ? (
                                <div className="space-y-4">
                                    <h4 className="font-bold text-[#121410]">Rapor Notları</h4>
                                    <TextareaInput
                                        label="Genel Yasal Notlar"
                                        placeholder="Tüm tapuları kapsayan genel notları buraya yazınız..."
                                        registration={register('yasal_notlar')}
                                        className="h-40"
                                    />
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <h4 className="font-bold text-[#121410]">Yasal Not Taslakları</h4>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newTemplate}
                                            onChange={(e) => setNewTemplate(e.target.value)}
                                            placeholder="Yeni taslak not metnini yazın"
                                            className="flex-1 px-4 py-2.5 rounded-xl bg-[#F9FAFB] border border-slate-100 outline-none focus:ring-2 focus:ring-[#D2FF57] transition-all text-sm"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (newTemplate.trim()) {
                                                    const current = watch('yasal_not_taslaklari') || [];
                                                    setValue('yasal_not_taslaklari', [...current, newTemplate.trim()]);
                                                    setNewTemplate('');
                                                }
                                            }}
                                            className="px-6 py-2.5 bg-[#121410] text-white rounded-xl text-sm font-bold hover:bg-black transition-all"
                                        >
                                            Taslağı Kaydet
                                        </button>
                                    </div>

                                    <div className="space-y-3">
                                        {yasalNotTaslaklari.map((template: string, i: number) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-2xl border border-slate-100 group">
                                                <p className="text-sm font-medium text-[#4B4B4B]">{template}</p>
                                                <div className="flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const currentNotes = watch('yasal_notlar') || '';
                                                            setValue('yasal_notlar', currentNotes ? `${currentNotes}\n${template}` : template);
                                                        }}
                                                        className="px-3 py-1.5 bg-[#D2FF57] text-[#121410] rounded-lg text-xs font-bold hover:bg-[#bfff2e] transition-all"
                                                    >
                                                        Notlara Aktar
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            const current = watch('yasal_not_taslaklari') || [];
                                                            setValue('yasal_not_taslaklari', current.filter((_: any, idx: number) => idx !== i));
                                                        }}
                                                        className="p-1.5 text-red-400 hover:text-red-500 transition-all"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        {yasalNotTaslaklari.length === 0 && (
                                            <p className="text-sm text-[#8A8A8A] italic">Henüz taslak not kaydedilmedi.</p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                );

            case 2:
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-7 space-y-8">
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 space-y-8">
                                <div>
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xl font-bold text-[#121410] flex items-center gap-2">
                                            <div className="w-1.5 h-6 bg-[#FF4E4E] rounded-full" />
                                            Lokasyon Bilgileri
                                        </h3>
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setIsTKGMHelpOpen(true)}
                                                className="w-9 h-9 rounded-xl bg-[#6F3FFD]/10 hover:bg-[#6F3FFD]/20 flex items-center justify-center transition-all group relative"
                                                title="TKGM'den KML nasıl alınır?"
                                            >
                                                <span className="text-[#6F3FFD] font-bold text-lg group-hover:scale-110 transition-transform">?</span>
                                                <div className="absolute bottom-full mb-2 right-0 hidden group-hover:block z-10">
                                                    <div className="bg-[#121410] text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                                                        TKGM'den KML Nasıl Alınır?
                                                        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[#121410]"></div>
                                                    </div>
                                                </div>
                                            </button>

                                            <label className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-[#F3F5F7] hover:bg-[#E5E7EB] rounded-xl transition-colors">
                                                <input
                                                    type="file"
                                                    accept=".kml"
                                                    className="hidden"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) {
                                                            const reader = new FileReader();
                                                            reader.onload = (event) => {
                                                                const text = event.target?.result as string;
                                                                const parser = new DOMParser();
                                                                const xmlDoc = parser.parseFromString(text, "text/xml");
                                                                const coordinatesText = xmlDoc.getElementsByTagName("coordinates")[0]?.textContent;

                                                                if (coordinatesText) {
                                                                    const points = coordinatesText.trim().split(/\s+/).map(point => {
                                                                        const [lon, lat] = point.split(',').map(Number);
                                                                        return { lat, lon };
                                                                    });

                                                                    if (points.length > 0) {
                                                                        const total = points.reduce((acc, curr) => ({ lat: acc.lat + curr.lat, lon: acc.lon + curr.lon }), { lat: 0, lon: 0 });
                                                                        const center = {
                                                                            lat: total.lat / points.length,
                                                                            lon: total.lon / points.length
                                                                        };

                                                                        setValue('koordinat_enlem', center.lat.toFixed(6));
                                                                        setValue('koordinat_boylam', center.lon.toFixed(6));
                                                                        setAiFilledFields(prev => ({
                                                                            ...prev,
                                                                            koordinat_enlem: true,
                                                                            koordinat_boylam: true
                                                                        }));
                                                                    }
                                                                }
                                                            };
                                                            reader.readAsText(file);
                                                        }
                                                    }}
                                                />
                                                <MapPin className="w-4 h-4 text-[#121410]" />
                                                <span className="text-sm font-bold text-[#121410]">KML Yükle</span>
                                            </label>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6 mb-6">
                                        <TextInput label="Enlem" registration={register('koordinat_enlem')} placeholder="00.000000" filledByAI={aiFilledFields['koordinat_enlem']} />
                                        <TextInput label="Boylam" registration={register('koordinat_boylam')} placeholder="00.000000" filledByAI={aiFilledFields['koordinat_boylam']} />
                                    </div>
                                    <TextareaInput label="Açık Adres Tarifi" registration={register('acik_adres')} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-[#121410] mb-6 flex items-center gap-2">
                                        <div className="w-1.5 h-6 bg-[#00BCD4] rounded-full" />
                                        Çevre Özellikleri
                                    </h3>
                                    <CheckboxGroup
                                        label="Yakın Çevre"
                                        options={[{ label: 'Okul', value: 'okul' }, { label: 'Hastane', value: 'hastane' }, { label: 'AVM', value: 'avm' }, { label: 'Metro', value: 'metro' }, { label: 'Park', value: 'park' }]}
                                        registration={register('cevre_ozellikleri')}
                                    />
                                    <div className="mt-6">
                                        <TextareaInput label="Ulaşım İmkanları" registration={register('ulasim_imkanlari')} />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                                <div className="flex justify-between items-center mb-8">
                                    <h3 className="text-xl font-bold text-[#121410] flex items-center gap-2">
                                        <div className="w-1.5 h-6 bg-[#6F3FFD] rounded-full" />
                                        <Globe className="w-5 h-5" /> Bölge ve Çevresel Özellikler
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={() => appendBolge({ id: Math.random().toString(), text: '', isActive: true })}
                                        className="text-xs font-bold text-white bg-[#121410] px-5 py-2 rounded-xl hover:bg-black transition-all flex items-center gap-2 shadow-sm"
                                    >
                                        <Plus className="w-4 h-4" /> Özellik Ekle
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {bolgeFields.map((field, bIndex) => (
                                        <motion.div
                                            key={field.id}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`
                                                group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300
                                                ${watch(`bolge_ozellikleri.${bIndex}.isActive`)
                                                    ? 'bg-[#6F3FFD]/5 border-[#6F3FFD]/20 shadow-sm'
                                                    : 'bg-[#F9FAFB] border-slate-100 hover:border-slate-200'}
                                            `}
                                        >
                                            <div className="relative flex items-center">
                                                <input
                                                    type="checkbox"
                                                    {...register(`bolge_ozellikleri.${bIndex}.isActive`)}
                                                    className="w-5 h-5 rounded-md border-0 bg-white text-[#6F3FFD] focus:ring-offset-0 focus:ring-2 focus:ring-[#6F3FFD] transition-all cursor-pointer checked:bg-[#6F3FFD]"
                                                />
                                            </div>

                                            <div className="flex-1">
                                                <input
                                                    {...register(`bolge_ozellikleri.${bIndex}.text`)}
                                                    className={`
                                                        w-full bg-transparent border-0 outline-none text-sm font-medium transition-all
                                                        ${watch(`bolge_ozellikleri.${bIndex}.isActive`) ? 'text-[#121410]' : 'text-slate-400 italic'}
                                                    `}
                                                    placeholder="Özellik metnini yazınız..."
                                                />
                                            </div>

                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    type="button"
                                                    onClick={() => removeBolge(bIndex)}
                                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                                    title="Sil"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5 sticky top-28 bg-white p-2 rounded-[32px] shadow-sm border border-slate-100 h-[500px] flex flex-col relative overflow-hidden group">
                            <div className="absolute top-6 left-6 z-10 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 shadow-lg flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-[#FF4E4E]" />
                                <span className="font-bold text-xs text-[#121410]">Konum Önizleme</span>
                            </div>

                            {(watch('koordinat_enlem') && watch('koordinat_boylam')) ? (
                                <iframe
                                    width="100%"
                                    height="100%"
                                    className="rounded-[24px] w-full h-full"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight={0}
                                    marginWidth={0}
                                    src={`https://maps.google.com/maps?q=${watch('koordinat_enlem')},${watch('koordinat_boylam')}&t=k&z=19&ie=UTF8&iwloc=&output=embed`}
                                ></iframe>
                            ) : (
                                <div className="w-full h-full bg-[#F3F5F7] rounded-[24px] flex flex-col items-center justify-center text-[#8A8A8A] gap-4">
                                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm">
                                        <MapPin className="w-8 h-8 text-[#BBB]" />
                                    </div>
                                    <p className="font-medium text-sm text-center px-6">Harita önizlemesi için koordinat girin veya KML yükleyin.</p>
                                </div>
                            )}
                        </div>
                    </div>
                );

            case 3:
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <h3 className="text-lg font-bold text-[#121410] mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-5 bg-[#FF9800] rounded-full" />
                                <Landmark className="w-5 h-5" /> Ruhsat ve İskan
                            </h3>
                            <div className="space-y-4">
                                <TextInput label="Ruhsat No" registration={register('api_ruhsat.ruhsat_no')} />
                                <DateInput label="Ruhsat Tarihi" registration={register('api_ruhsat.ruhsat_tarihi')} />
                                <SelectInput label="İskan Durumu" options={['Var', 'Yok', 'Kismen']} registration={register('api_yapi_kullanim.var_yok')} />
                            </div>
                        </div>
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <h3 className="text-lg font-bold text-[#121410] mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-5 bg-[#4CAF50] rounded-full" />
                                <Building2 className="w-5 h-5" /> İmar Durumu
                            </h3>
                            <div className="space-y-4">
                                <SelectInput label="Plan Türü" options={['1/1000', '1/5000', 'Plansız']} registration={register('imar_durumu.plan_turu')} />
                                <TextInput label="Fonksiyon" registration={register('imar_durumu.fonksiyon')} />
                                <div className="grid grid-cols-2 gap-4">
                                    <TextInput label="Emsal (KAKS)" registration={register('imar_durumu.kaks_emsal')} />
                                    <TextInput label="Hmax / Kat" registration={register('imar_durumu.kat_adedi')} />
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 4:
                return (
                    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                        <h3 className="text-xl font-bold text-[#121410] mb-6 flex items-center gap-2">
                            <div className="w-1.5 h-6 bg-[#00BCD4] rounded-full" />
                            <Building2 className="w-5 h-5" /> Emsal Bilgileri
                        </h3>
                        <div className="space-y-6">
                            <div className="p-6 bg-[#F9FAFB] rounded-2xl border border-slate-100">
                                <h4 className="font-bold text-sm mb-4 text-[#121410] uppercase tracking-wider">Emsal Açıklamaları</h4>
                                <TextareaInput
                                    label="Emsal açıklamalarını buraya yazın..."
                                    registration={register('emsal_aciklamalari')}
                                    placeholder="Emsal açıklamalarını buraya yazın..."
                                    className="min-h-[100px]"
                                />
                                <p className="text-xs text-slate-400 mt-2">Bu alan sayfa başı olarak otomatik kaydedilir.</p>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-bold text-sm text-[#121410] uppercase tracking-wider">Emsal Bilgileri</h4>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <SelectInput
                                        label="Emsal Durumu"
                                        options={['Seçiniz', 'Satılık', 'Kiralık', 'Satılmış', 'Genel Beyan', 'Çevre Araştırması']}
                                        registration={register('emsal_durumu')}
                                    />
                                    <SelectInput
                                        label="Kimden"
                                        options={['Seçiniz', 'Sahibi', 'Emlak Ofisi', 'Köy Muhtarı', 'Diğer']}
                                        registration={register('emsal_kimden')}
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <TextInput
                                        label="Telefon Numarası"
                                        registration={register('emsal_telefon')}
                                        placeholder="0 (5xx) xxx xx xx"
                                    />
                                </div>

                                <TextareaInput
                                    label="Emsal Açıklaması"
                                    registration={register('emsal_aciklama')}
                                    placeholder="Kısa açıklama giriniz..."
                                    className="min-h-[80px]"
                                />

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <NumberInput
                                        label="Satış Fiyatı (TL)"
                                        registration={register('emsal_satis_fiyati')}
                                        placeholder="Satış fiyatını giriniz"
                                    />
                                    <NumberInput
                                        label="Kullanım Alanı (m²)"
                                        registration={register('emsal_kullanim_alani')}
                                        placeholder="Kullanım alanını giriniz"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <NumberInput
                                        label="Birim Fiyatı (TL/m²)"
                                        registration={register('emsal_birim_fiyati')}
                                        placeholder="Birim fiyatını giriniz"
                                    />
                                    <NumberInput
                                        label="Pazarlık Oranı (%)"
                                        registration={register('emsal_pazarlik_orani')}
                                        placeholder="Pazarlık oranını giriniz"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <NumberInput
                                        label="Şerefiye Oranı (%)"
                                        registration={register('emsal_serefiye_orani')}
                                        placeholder="Şerefiye oranını giriniz"
                                    />
                                    <div className="relative">
                                        <NumberInput
                                            label="Net Birim Fiyatı (TL/m²)"
                                            registration={register('emsal_net_birim_fiyati')}
                                            placeholder="Otomatik hesaplanır"
                                            disabled
                                        />
                                        <p className="text-xs text-slate-400 mt-1">Formül: birim × (1 - pazarlık/100) × (1 + şerefiye/100)</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 5:
                return (
                    <div className="space-y-10">
                        {/* Satış Kabiliyeti Durumu */}
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <h3 className="text-xl font-bold text-[#121410] mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-[#6F3FFD] rounded-full" />
                                <Edit3 className="w-5 h-5 text-[#6F3FFD]" /> Satış Kabiliyeti Durumu
                            </h3>

                            <div className="flex border-b border-slate-100 mb-6 font-bold">
                                <button
                                    type="button"
                                    onClick={() => setValue('satis_kabiliyeti_tab', 'satis_kabiliyeti')}
                                    className={`px-8 py-3 text-sm transition-all border-b-2 ${watch('satis_kabiliyeti_tab') === 'satis_kabiliyeti' ? 'border-[#6F3FFD] text-[#6F3FFD]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                                >
                                    Satış Kabiliyeti
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setValue('satis_kabiliyeti_tab', 'taslaklari')}
                                    className={`px-8 py-3 text-sm transition-all border-b-2 ${watch('satis_kabiliyeti_tab') === 'taslaklari' ? 'border-[#6F3FFD] text-[#6F3FFD]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                                >
                                    Satış Kabiliyeti Taslakları
                                </button>
                            </div>

                            <div className="p-1">
                                <TextareaInput
                                    label="Satış Kabiliyeti Açıklaması"
                                    registration={register('satis_kabiliyeti_text')}
                                    className="min-h-[140px] focus:ring-[#6F3FFD]/20 ring-offset-0"
                                    placeholder="Satış kabiliyeti değerlendirmesini detaylıca buraya yazın..."
                                />
                                <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
                                    <Sparkles className="w-3 h-3 text-blue-400" />
                                    <span>İçerik daha sonra otomatik metin builder ile zenginleştirilebilir.</span>
                                </div>
                            </div>
                        </div>

                        {/* Olumlu/Olumsuz Faktörler */}
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <div className="flex justify-between items-center mb-8 border-b border-slate-50 pb-6">
                                <h3 className="text-xl font-bold text-[#121410] flex items-center gap-2">
                                    <div className="w-1.5 h-6 bg-[#00BCD4] rounded-full" />
                                    <Landmark className="w-5 h-5 text-[#00BCD4]" /> Olumlu/Olumsuz Faktörler
                                </h3>
                                <button
                                    type="button"
                                    className="px-5 py-2.5 bg-[#6F3FFD]/10 text-[#6F3FFD] rounded-2xl text-xs font-bold hover:bg-[#6F3FFD] hover:text-white transition-all flex items-center gap-2"
                                >
                                    <Sparkles className="w-4 h-4" /> Faktörleri Yönet
                                </button>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                {/* Olumlu Faktörler Container */}
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-bold text-[#121410]">Olumlu Faktörler:</label>
                                        <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-bold">
                                            {OLUMLU_FAKTORLER.filter(f => f.toLowerCase().includes(olumluSearch.toLowerCase())).length} Seçenek
                                        </span>
                                    </div>

                                    <div className="relative group">
                                        <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-300 group-focus-within:text-[#00BCD4] transition-colors" />
                                        <input
                                            type="text"
                                            value={olumluSearch}
                                            onChange={(e) => setOlumluSearch(e.target.value)}
                                            placeholder="Faktörlerde ara..."
                                            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F9FAFB] border border-slate-100 outline-none focus:ring-2 focus:ring-[#00BCD4]/10 focus:border-[#00BCD4] text-sm transition-all"
                                        />
                                    </div>

                                    <div className="max-h-[280px] overflow-y-auto pr-2 custom-scrollbar space-y-1 bg-[#F9FAFB] p-2 rounded-2xl border border-slate-50">
                                        {OLUMLU_FAKTORLER.filter(f => f.toLowerCase().includes(olumluSearch.toLowerCase())).map((faktor, idx) => {
                                            const isSelected = (watch('olumlu_faktorler') || []).includes(faktor);
                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => toggleFaktor('olumlu_faktorler', faktor)}
                                                    className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-between group ${isSelected ? 'bg-[#00BCD4] text-white font-bold shadow-md shadow-cyan-100' : 'hover:bg-white text-slate-600'}`}
                                                >
                                                    {faktor}
                                                    {isSelected && <Check className="w-4 h-4" />}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Selected Content */}
                                    <div className="min-h-[60px] p-4 rounded-2xl border-2 border-dashed border-slate-100 bg-emerald-50/10 flex flex-wrap gap-2">
                                        {(watch('olumlu_faktorler') || []).length > 0 ? (
                                            (watch('olumlu_faktorler') || []).map((faktor: string, idx: number) => (
                                                <motion.span
                                                    layout
                                                    initial={{ scale: 0.8, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    key={idx}
                                                    className="px-3 py-1.5 bg-white text-emerald-700 border border-emerald-100 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-sm"
                                                >
                                                    {faktor}
                                                    <button type="button" onClick={() => toggleFaktor('olumlu_faktorler', faktor)} className="hover:text-red-500 transition-colors">
                                                        <X className="w-3.5 h-3.5" />
                                                    </button>
                                                </motion.span>
                                            ))
                                        ) : (
                                            <span className="text-xs text-slate-400 italic m-auto">Henüz olumlu faktör seçilmedi.</span>
                                        )}
                                    </div>
                                </div>

                                {/* Olumsuz Faktörler Container */}
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-bold text-[#121410]">Olumsuz Faktörler:</label>
                                        <span className="text-[10px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full font-bold">
                                            {OLUMSUZ_FAKTORLER.filter(f => f.toLowerCase().includes(olumsuzSearch.toLowerCase())).length} Seçenek
                                        </span>
                                    </div>

                                    <div className="relative group">
                                        <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-300 group-focus-within:text-rose-400 transition-colors" />
                                        <input
                                            type="text"
                                            value={olumsuzSearch}
                                            onChange={(e) => setOlumsuzSearch(e.target.value)}
                                            placeholder="Faktörlerde ara..."
                                            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F9FAFB] border border-slate-100 outline-none focus:ring-2 focus:ring-rose-400/10 focus:border-rose-300 text-sm transition-all"
                                        />
                                    </div>

                                    <div className="max-h-[280px] overflow-y-auto pr-2 custom-scrollbar space-y-1 bg-[#F9FAFB] p-2 rounded-2xl border border-slate-50">
                                        {OLUMSUZ_FAKTORLER.filter(f => f.toLowerCase().includes(olumsuzSearch.toLowerCase())).map((faktor, idx) => {
                                            const isSelected = (watch('olumsuz_faktorler') || []).includes(faktor);
                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => toggleFaktor('olumsuz_faktorler', faktor)}
                                                    className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-between group ${isSelected ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-100' : 'hover:bg-white text-slate-600'}`}
                                                >
                                                    {faktor}
                                                    {isSelected && <Check className="w-4 h-4" />}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Selected Content */}
                                    <div className="min-h-[60px] p-4 rounded-2xl border-2 border-dashed border-slate-100 bg-rose-50/10 flex flex-wrap gap-2">
                                        {(watch('olumsuz_faktorler') || []).length > 0 ? (
                                            (watch('olumsuz_faktorler') || []).map((faktor: string, idx: number) => (
                                                <motion.span
                                                    layout
                                                    initial={{ scale: 0.8, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    key={idx}
                                                    className="px-3 py-1.5 bg-white text-rose-700 border border-rose-100 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-sm"
                                                >
                                                    {faktor}
                                                    <button type="button" onClick={() => toggleFaktor('olumsuz_faktorler', faktor)} className="hover:text-red-500 transition-colors">
                                                        <X className="w-3.5 h-3.5" />
                                                    </button>
                                                </motion.span>
                                            ))
                                        ) : (
                                            <span className="text-xs text-slate-400 italic m-auto">Henüz olumsuz faktör seçilmedi.</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Değerleme Detayı */}
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <h3 className="text-xl font-bold text-[#121410] mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-[#FF9800] rounded-full" />
                                <FileText className="w-5 h-5 text-[#FF9800]" /> Değerleme Detayı
                            </h3>

                            <div className="flex border-b border-slate-100 mb-6 font-bold">
                                <button
                                    type="button"
                                    onClick={() => setValue('degerleme_detay_tab', 'detay')}
                                    className={`px-8 py-3 text-sm transition-all border-b-2 ${watch('degerleme_detay_tab') === 'detay' ? 'border-[#FF9800] text-[#FF9800]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                                >
                                    Değerleme Detayı
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setValue('degerleme_detay_tab', 'taslaklari')}
                                    className={`px-8 py-3 text-sm transition-all border-b-2 ${watch('degerleme_detay_tab') === 'taslaklari' ? 'border-[#FF9800] text-[#FF9800]' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                                >
                                    Değerleme Detayı Taslakları
                                </button>
                            </div>

                            <TextareaInput
                                label="Değerleme Teknik Açıklamaları"
                                registration={register('degerleme_detayi')}
                                className="min-h-[160px]"
                                placeholder="Pazar analizi, hesaplama yöntemleri ve diğer teknik detayları buraya yazın..."
                            />
                        </div>

                        {/* Değerleme Sonuçları */}
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100">
                            <h3 className="text-xl font-bold text-[#121410] mb-8 flex items-center gap-2">
                                <div className="w-1.5 h-6 bg-[#4CAF50] rounded-full" />
                                <FileCheck className="w-5 h-5 text-[#4CAF50]" /> Değerleme Sonuçları
                            </h3>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                {/* Yasal Column */}
                                <div className="space-y-6">
                                    <h4 className="font-bold text-xs text-slate-400 uppercase tracking-[0.2em] border-l-4 border-[#4CAF50] pl-3 mb-6">Yasal Veriler</h4>
                                    <div className="bg-[#F9FAFB] p-8 rounded-[24px] border border-slate-100 space-y-5">
                                        <div className="grid grid-cols-2 gap-4">
                                            <TextInput label="Ada No" registration={register('yasal_ada_no')} />
                                            <TextInput label="Parsel No" registration={register('yasal_parsel_no')} />
                                        </div>
                                        <TextInput label="Nitelik" registration={register('yasal_nitelik')} />
                                        <div className="grid grid-cols-2 gap-4">
                                            <NumberInput label="Yasal Alanı" registration={register('yasal_alan')} suffix="m²" />
                                            <NumberInput label="Birim Değer" registration={register('yasal_birim_deger')} suffix="TL" />
                                        </div>
                                        <div className="pt-4 border-t border-slate-200">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block tracking-wider">Toplam Yasal Değer</label>
                                            <div className="bg-white px-5 py-3 rounded-xl border border-emerald-100 text-[#2E7D32] font-black text-lg">
                                                {(Number(watch('yasal_alan') || 0) * Number(watch('yasal_birim_deger') || 0)).toLocaleString('tr-TR')} TL
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Mevcut Column */}
                                <div className="space-y-6">
                                    <h4 className="font-bold text-xs text-slate-400 uppercase tracking-[0.2em] border-l-4 border-[#FF9800] pl-3 mb-6">Mevcut Durum</h4>
                                    <div className="bg-[#F9FAFB] p-8 rounded-[24px] border border-slate-100 space-y-5">
                                        <div className="grid grid-cols-2 gap-4">
                                            <TextInput label="Ada No" registration={register('mevcut_ada_no')} />
                                            <TextInput label="Parsel No" registration={register('mevcut_parsel_no')} />
                                        </div>
                                        <TextInput label="Nitelik" registration={register('mevcut_nitelik')} />
                                        <div className="grid grid-cols-2 gap-4">
                                            <NumberInput label="Mevcut Alanı" registration={register('mevcut_alan')} suffix="m²" />
                                            <NumberInput label="Birim Değer" registration={register('mevcut_birim_deger')} suffix="TL" />
                                        </div>
                                        <div className="pt-4 border-t border-slate-200">
                                            <label className="text-[10px] font-bold text-slate-400 uppercase mb-2 block tracking-wider">Toplam Mevcut Değer</label>
                                            <div className="bg-white px-5 py-3 rounded-xl border border-orange-100 text-[#E65100] font-black text-lg">
                                                {(Number(watch('mevcut_alan') || 0) * Number(watch('mevcut_birim_deger') || 0)).toLocaleString('tr-TR')} TL
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 flex justify-between items-center p-6 bg-[#F3F5F7] rounded-[24px] border border-slate-200">
                                <button
                                    onClick={prevStep}
                                    type="button"
                                    className="px-8 py-3 bg-white text-[#121410] rounded-2xl text-sm font-bold hover:bg-white/50 border border-slate-200 transition-all flex items-center gap-2"
                                >
                                    <ChevronLeft className="w-4 h-4" /> Geri Dön
                                </button>
                                <button
                                    onClick={nextStep}
                                    type="button"
                                    className="px-10 py-3 bg-[#6F3FFD] text-white rounded-2xl text-sm font-black hover:bg-[#5a32cc] shadow-lg shadow-[#6F3FFD]/20 transition-all flex items-center gap-2"
                                >
                                    Sonraki Adıma Geç <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                );

            case 6:
                return (
                    <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                            <Sparkles className="w-40 h-40 text-[#E91E63]" />
                        </div>

                        <h3 className="text-2xl font-black text-[#121410] mb-8 flex items-center gap-3">
                            <div className="w-2 h-10 bg-[#E91E63] rounded-full" />
                            Değerleme Sonucu
                        </h3>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                            <div className="lg:col-span-2 space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <SelectInput label="Satış Kabiliyeti" options={['Yüksek', 'Orta', 'Düşük', 'Zor', 'Çok Zor']} registration={register('satis_kabiliyeti')} />
                                    <TextInput label="Para Birimi" registration={register('para_birimi')} />
                                </div>
                                <TextareaInput
                                    label="Nihai Uzman Görüşü"
                                    registration={register('uzman_yorumu')}
                                    className="min-h-[250px] bg-slate-50/50"
                                />
                            </div>

                            <div className="space-y-6">
                                <div className="p-8 bg-[#121410] rounded-[32px] text-white shadow-2xl shadow-[#121410]/20">
                                    <h4 className="font-bold text-[#E91E63] text-xs uppercase tracking-[0.2em] mb-4">Takdir Edilen Değer</h4>
                                    <div className="space-y-4">
                                        <TextInput
                                            label="Değer (Sayısal)"
                                            registration={register('takdir_edilen_deger')}
                                            className="bg-white/10 border-white/20 text-white placeholder:text-white/30 !mb-0"
                                        />
                                        <div className="pt-4 border-t border-white/10">
                                            <p className="text-[10px] text-white/40 uppercase mb-2 font-bold tracking-widest text-center">Özet Değer</p>
                                            <div className="text-4xl font-black text-center text-white">
                                                {Number(watch('takdir_edilen_deger') || 0).toLocaleString('tr-TR')} {watch('para_birimi') || 'TL'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6 bg-rose-50/50 rounded-2xl border border-rose-100">
                                    <p className="text-xs text-rose-800 font-medium leading-relaxed">
                                        * Not: Bu aşamada girdiğiniz değerler raporun resmi sonuçları olacaktır. 'Kaydet' işlemi sonrası düzenleme yapılamayabilir.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 flex justify-between items-center border-t border-slate-100 pt-8">
                            <button
                                type="button"
                                onClick={prevStep}
                                className="px-8 py-3 text-slate-400 font-bold hover:text-slate-800 transition-all flex items-center gap-2"
                            >
                                <ChevronLeft className="w-4 h-4" /> Geri Dön
                            </button>
                            <button
                                type="button"
                                onClick={handleSubmit(onSubmit)}
                                className="px-12 py-4 bg-[#E91E63] text-white rounded-2xl font-black shadow-xl shadow-[#E91E63]/20 hover:bg-[#c2185b] transition-all flex items-center gap-3"
                            >
                                <Save className="w-5 h-5" /> Raporu Onayla ve Bitir
                            </button>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="sticky top-16 z-20 bg-[#F3F5F7]/95 backdrop-blur-sm py-1 mb-2 border-b border-white">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                    <div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-[#8A8A8A] uppercase tracking-wider mb-0.5">
                            Adım {currentStep + 1} / {STEPS.length}
                        </div>
                        <h1 className="text-xl font-bold text-[#121410]">
                            {(currentStep === 1 && isTarla) ? 'Tarla Bilgileri' : STEPS[currentStep].title}
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <CompletionCircle completedFields={completedFieldsCount} totalFields={totalFieldsEstimate} />
                        <button className="hidden md:flex px-3 py-1.5 bg-white text-[#121410] font-bold rounded-full shadow-sm hover:shadow-md transition-all items-center gap-1.5 border border-slate-100 text-xs">
                            <Save className="w-3.5 h-3.5 text-[#8A8A8A]" />
                            Taslak Kaydet
                        </button>
                    </div>
                </div>

                <ProgressBar
                    currentStep={currentStep}
                    totalSteps={STEPS.length}
                    labels={STEPS.map((s, idx) => (idx === 1 && isTarla) ? 'Tarla Bilgileri' : s.label)}
                />
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {renderStepContent()}
                </motion.div>
            </AnimatePresence>

            <div className="fixed bottom-0 right-0 left-0 bg-white border-t border-slate-100 py-3 px-6 z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <button
                        onClick={prevStep}
                        disabled={currentStep === 0}
                        className={`flex items-center gap-2 px-6 py-2.5 font-bold rounded-xl transition-all text-sm ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'text-[#8A8A8A] hover:bg-[#F3F5F7] hover:text-[#121410]'}`}
                    >
                        <ChevronLeft className="w-4 h-4" /> Önceki Adım
                    </button>

                    <div className="flex items-center gap-3">
                        <button className="md:hidden px-6 py-2.5 bg-[#F3F5F7] text-[#121410] font-bold rounded-xl text-sm">
                            Kaydet
                        </button>

                        {currentStep < STEPS.length - 1 ? (
                            <button
                                onClick={nextStep}
                                className="flex items-center gap-2 px-8 py-2.5 bg-[#121410] text-white font-bold rounded-xl shadow-lg hover:bg-black hover:scale-105 transition-all group text-sm"
                            >
                                Kaydet ve Devam Et
                                <ArrowRight className="w-4 h-4 text-[#D2FF57] group-hover:translate-x-1 transition-transform" />
                            </button>
                        ) : (
                            <button
                                onClick={handleSubmit(onSubmit)}
                                className="flex items-center gap-2 px-8 py-2.5 bg-[#D2FF57] text-[#121410] font-bold rounded-xl shadow-[0_10px_30px_rgba(210,255,87,0.4)] hover:shadow-[0_15px_40px_rgba(210,255,87,0.6)] hover:scale-105 transition-all text-sm"
                            >
                                <FileCheck className="w-4 h-4" />
                                Raporu Tamamla
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <TKGMHelpModal
                isOpen={isTKGMHelpOpen}
                onClose={() => setIsTKGMHelpOpen(false)}
                tapuBilgileri={{
                    il: watch('il'),
                    ilce: watch('ilce'),
                    mahalle: watch('mahalle'),
                    ada: tapuFields[0]?.ada,
                    parsel: tapuFields[0]?.parsel,
                }}
            />
        </div>
    );
}
