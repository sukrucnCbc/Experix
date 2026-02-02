"use client";

import { FileText, Clock, CheckCircle, FileEdit, TrendingUp, MoreHorizontal, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Hoş Geldin, Eksperim! 👋</h1>
                    <p className="text-slate-500 mt-1">Bugünkü değerleme raporların seni bekliyor.</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Yeni Talep Oluştur
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Toplam Talep"
                    value="124"
                    trend="+12%"
                    icon={<FileText className="w-6 h-6 text-blue-600" />}
                    bg="bg-blue-50"
                    borderColor="border-blue-100"
                />
                <StatsCard
                    title="Devam Eden"
                    value="48"
                    trend="+5%"
                    icon={<Clock className="w-6 h-6 text-amber-600" />}
                    bg="bg-amber-50"
                    borderColor="border-amber-100"
                />
                <StatsCard
                    title="Tamamlanan"
                    value="64"
                    trend="+18%"
                    icon={<CheckCircle className="w-6 h-6 text-emerald-600" />}
                    bg="bg-emerald-50"
                    borderColor="border-emerald-100"
                />
                <StatsCard
                    title="Taslak"
                    value="12"
                    trend="-3%"
                    icon={<FileEdit className="w-6 h-6 text-slate-600" />}
                    bg="bg-slate-100"
                    borderColor="border-slate-200"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Table (2 cols) */}
                <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">Son Talepler</h3>
                            <p className="text-sm text-slate-400 mt-1">En son güncellenen 5 rapor listeleniyor</p>
                        </div>
                        <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-full transition-colors flex items-center gap-1">
                            Tümünü Gör <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                    <TaleplerTable />
                </div>

                {/* Right: Activity / Chart (1 col) */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-slate-800">Haftalık Aktivite</h3>
                        <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
                            <MoreHorizontal className="w-5 h-5 text-slate-400" />
                        </button>
                    </div>

                    <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50 group hover:border-blue-200 transition-colors cursor-default relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="text-center z-10">
                            <TrendingUp className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                            <p className="text-sm text-slate-400 font-medium">Grafik verisi yükleniyor...</p>
                        </div>
                    </div>

                    <div className="mt-6 space-y-4">
                        <ActivityItem title="Rapor Tamamlandı" desc="Ahmet Yılmaz - Konut" time="2s" color="bg-emerald-500" />
                        <ActivityItem title="Yeni Talep Atandı" desc="Garanti Bankası - Tarla" time="5s" color="bg-blue-500" />
                        <ActivityItem title="Revize İsteği" desc="Mehmet Demir - Dükkan" time="1g" color="bg-amber-500" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatsCard({ title, value, trend, icon, bg, borderColor }: any) {
    const isPositive = trend.startsWith('+');
    return (
        <div className={`bg-white p-6 rounded-3xl shadow-sm border ${borderColor} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500 group-hover:text-slate-600 transition-colors">{title}</p>
                    <h3 className="text-4xl font-bold text-slate-800 mt-3 tracking-tight">{value}</h3>
                </div>
                <div className={`p-4 rounded-2xl ${bg} group-hover:scale-110 transition-transform duration-300`}>
                    {icon}
                </div>
            </div>
            <div className="mt-6 flex items-center gap-2">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'} flex items-center gap-1`}>
                    {isPositive && <TrendingUp className="w-3 h-3" />} {trend}
                </span>
                <span className="text-xs text-slate-400 font-medium">geçen aya göre</span>
            </div>
        </div>
    )
}

function TaleplerTable() {
    const data = [
        { id: '1001', musteri: 'Ahmet Yılmaz', tip: 'Konut', durum: 'Tamamlandı', tarih: '2 saat önce' },
        { id: '1002', musteri: 'Garanti BBVA', tip: 'Tarla', durum: 'Devam Eden', tarih: '5 saat önce' },
        { id: '1003', musteri: 'Mehmet Demir', tip: 'Dükkan', durum: 'İncelemede', tarih: '1 gün önce' },
        { id: '1004', musteri: 'Ziraat Bankası', tip: 'Konut', durum: 'Taslak', tarih: '2 gün önce' },
        { id: '1005', musteri: 'Vakıfbank', tip: 'Cins Tahsisli', durum: 'Bekliyor', tarih: '3 gün önce' },
    ];

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="bg-slate-50/50 text-slate-500 uppercase font-semibold text-xs border-b border-slate-100">
                    <tr>
                        <th className="px-6 py-4 rounded-tl-xl text-xs tracking-wider">Talep No</th>
                        <th className="px-6 py-4 text-xs tracking-wider">Müşteri / Banka</th>
                        <th className="px-6 py-4 text-xs tracking-wider">Tip</th>
                        <th className="px-6 py-4 text-xs tracking-wider">Durum</th>
                        <th className="px-6 py-4 rounded-tr-xl text-xs tracking-wider text-right">Düzenlenme</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {data.map((item) => (
                        <tr key={item.id} className="hover:bg-blue-50/30 transition-colors cursor-pointer group">
                            <td className="px-6 py-5 font-bold text-slate-900 group-hover:text-blue-600 transition-colors">#{item.id}</td>
                            <td className="px-6 py-5 font-medium text-slate-700">{item.musteri}</td>
                            <td className="px-6 py-5">
                                <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold border border-slate-200 group-hover:border-slate-300 transition-colors">
                                    {item.tip}
                                </span>
                            </td>
                            <td className="px-6 py-5">
                                <StatusBadge status={item.durum} />
                            </td>
                            <td className="px-6 py-5 text-slate-400 text-right font-medium">{item.tarih}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

function StatusBadge({ status }: { status: string }) {
    const styles = {
        'Tamamlandı': 'bg-emerald-100 text-emerald-700 border-emerald-200 ring-emerald-500/20',
        'Devam Eden': 'bg-blue-100 text-blue-700 border-blue-200 ring-blue-500/20',
        'İncelemede': 'bg-amber-100 text-amber-700 border-amber-200 ring-amber-500/20',
        'Taslak': 'bg-slate-100 text-slate-600 border-slate-200 ring-slate-500/20',
        'Bekliyor': 'bg-purple-100 text-purple-700 border-purple-200 ring-purple-500/20',
    }[status] || 'bg-gray-100 text-gray-700';

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ring-4 ring-opacity-10 ${styles} shadow-sm`}>
            {status}
        </span>
    )
}

function ActivityItem({ title, desc, time, color }: any) {
    return (
        <div className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer">
            <div className={`w-2.5 h-2.5 rounded-full ${color} shadow-[0_0_8px] shadow-${color.split('-')[1]}-500/50`} />
            <div className="flex-1">
                <h4 className="text-sm font-semibold text-slate-800">{title}</h4>
                <p className="text-xs text-slate-500">{desc}</p>
            </div>
            <span className="text-xs font-medium text-slate-400">{time}</span>
        </div>
    )
}
