'use client';

import { useState, useMemo } from 'react';
import Section from '@/components/ui/Section';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import GradientText from '@/components/ui/GradientText';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
    Search,
    Download,
    Users,
    Info,
    HardDrive,
    Sparkles,
    ShieldCheck,
    AlertTriangle,
    Copy,
    Check,
    Key,
    Terminal
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { OPERATING_SYSTEMS } from '@/data/operatingSystems';

export default function OSPage() {
    const { t, locale } = useLanguage();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<string>('All');
    const [hoveredCard, setHoveredCard] = useState<string | null>(null);
    const [selectedLanguage, setSelectedLanguage] = useState<Record<string, string>>({});
    const [selectedArch, setSelectedArch] = useState<Record<string, string>>({});
    const [showProductKeys, setShowProductKeys] = useState<Record<string, boolean>>({});

    const categories = [
        { id: 'All', name: t.os.catAll, special: false },
        { id: 'Cybersecurity', name: t.os.catCyber, special: false },
        { id: 'Windows', name: t.os.catWindows, special: false },
        { id: 'General', name: t.os.catGeneral, special: false },
        { id: 'Activation', name: locale === 'en' ? '⚡ Win & Office Activation' : locale === 'ru' ? '⚡ Активация Win & Office' : '⚡ Win & Office Aktivatsiya', special: true },
    ];

    // Filter systems
    const filteredOS = useMemo(() => {
        return OPERATING_SYSTEMS.filter(os => {
            const matchesSearch =
                os.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                os.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                os.targetAudience.toLowerCase().includes(searchQuery.toLowerCase()) ||
                os.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

            const matchesCategory = activeCategory === 'All' || os.category === activeCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, activeCategory]);

    return (
        <div className="pt-8 px-6 max-w-7xl mx-auto min-h-screen">
            <Section>
                <div className="mb-12 relative">
                    <div className="absolute top-0 right-0 opacity-10 blur-xl pointer-events-none">
                        <Sparkles className="w-48 h-48 text-blue-500 animate-pulse" />
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
                        {t.os.title} <GradientText animate>{t.os.titleHighlight}</GradientText>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mb-8">
                        {t.os.subtitle}
                    </p>

                    {/* Filter and Search Bar */}
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                        {/* Category Selector */}
                        <div className="flex flex-wrap gap-2 w-full md:w-auto">
                            {categories.map((cat) => {
                                const isActive = activeCategory === cat.id;
                                if (cat.special) {
                                    return (
                                        <button
                                            key={cat.id}
                                            onClick={() => setActiveCategory(cat.id)}
                                            className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${isActive
                                                    ? 'text-black bg-orange-400 shadow-[0_0_20px_rgba(251,146,60,0.5)]'
                                                    : 'text-orange-400 bg-orange-500/10 border border-orange-500/30 hover:bg-orange-500/20'
                                                }`}
                                        >
                                            {cat.name}
                                        </button>
                                    );
                                }
                                return (
                                    <button
                                        key={cat.id}
                                        onClick={() => setActiveCategory(cat.id)}
                                        className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${isActive
                                                ? 'text-black bg-white shadow-[0_0_20px_rgba(255,255,255,0.25)]'
                                                : 'text-gray-400 hover:text-white bg-white/5 border border-white/5 hover:bg-white/10'
                                            }`}
                                    >
                                        {cat.name}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Search Input */}
                        <div className="relative w-full md:max-w-md">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-500" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-4 py-2.5 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:bg-white/10 focus:ring-1 focus:ring-blue-500/50 transition-all backdrop-blur-sm"
                                placeholder={t.os.searchPlaceholder}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Operating System Grid - hidden when Activation tab is active */}
                {activeCategory !== 'Activation' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                        <AnimatePresence mode="popLayout">
                            {filteredOS.length > 0 ? (
                                filteredOS.map((os) => {
                                    const LogoComponent = os.logo;
                                    const isHovered = hoveredCard === os.id;

                                    const hasVariants = !!os.variants && os.variants.length > 0;
                                    let currentDownloadUrl = os.downloadUrl;
                                    let currentDownloadSize = os.downloadSize;
                                    let availableLanguages: string[] = [];
                                    let availableArchs: string[] = [];
                                    let currentLang = '';
                                    let currentAr = '';

                                    if (hasVariants && os.variants) {
                                        availableLanguages = Array.from(new Set(os.variants.map(v => v.language)));
                                        currentLang = selectedLanguage[os.id] || availableLanguages[0];
                                        const langVariants = os.variants.filter(v => v.language === currentLang);
                                        availableArchs = Array.from(new Set(langVariants.map(v => v.architecture)));
                                        currentAr = selectedArch[os.id] || availableArchs[0];
                                        if (!availableArchs.includes(currentAr)) {
                                            currentAr = availableArchs[0];
                                        }
                                        const matchedVariant = os.variants.find(v => v.language === currentLang && v.architecture === currentAr);
                                        if (matchedVariant) {
                                            currentDownloadUrl = matchedVariant.downloadUrl;
                                            currentDownloadSize = matchedVariant.downloadSize || os.downloadSize;
                                        }
                                    }

                                    return (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.3 }}
                                            key={os.id}
                                            onMouseEnter={() => setHoveredCard(os.id)}
                                            onMouseLeave={() => setHoveredCard(null)}
                                            className="relative"
                                        >
                                            <Card
                                                className="h-full p-6 flex flex-col justify-between transition-all duration-500"
                                                hoverEffect={false}
                                                style={{
                                                    borderColor: isHovered ? `${os.accentColor}40` : '#1f1f1f',
                                                    boxShadow: isHovered
                                                        ? `0 10px 40px -10px ${os.accentColor}15, 0 0 25px -5px ${os.accentColor}10`
                                                        : 'none',
                                                }}
                                            >
                                                <div className="space-y-5">
                                                    {/* Header Icon + Sizes */}
                                                    <div className="flex items-center justify-between">
                                                        <div
                                                            className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300"
                                                            style={{
                                                                backgroundColor: `${os.accentColor}12`,
                                                                border: `1px solid ${os.accentColor}25`
                                                            }}
                                                        >
                                                            <LogoComponent />
                                                        </div>
                                                        <div className="flex items-center gap-1.5 text-xs text-gray-500 bg-white/5 border border-white/5 px-2.5 py-1 rounded-full">
                                                            <HardDrive className="w-3.5 h-3.5" />
                                                            <span>{currentDownloadSize}</span>
                                                        </div>
                                                    </div>

                                                    {/* Title & Tags */}
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <h3 className="text-xl font-bold tracking-tight text-white">
                                                                {os.name}
                                                            </h3>
                                                        </div>

                                                        {/* Custom tags */}
                                                        <div className="flex flex-wrap gap-1.5 mt-2">
                                                            {os.tags.map(tag => (
                                                                <span
                                                                    key={tag}
                                                                    className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/5 text-gray-400"
                                                                >
                                                                    {tag}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Description */}
                                                    <p className="text-gray-400 text-sm leading-relaxed">
                                                        {os.description}
                                                    </p>

                                                    {/* Dynamic Variant Selector */}
                                                    {hasVariants && (
                                                        <div className="space-y-3 pt-3 border-t border-white/5">
                                                            <div className="flex flex-wrap items-center gap-3 bg-white/5 p-2 rounded-lg border border-white/5">
                                                                {/* Language */}
                                                                <div className="flex items-center gap-1.5">
                                                                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Til:</span>
                                                                    {availableLanguages.length > 1 ? (
                                                                        <div className="flex gap-1 bg-black/40 p-0.5 rounded border border-white/5">
                                                                            {availableLanguages.map(lang => {
                                                                                const isSelected = currentLang === lang;
                                                                                return (
                                                                                    <button
                                                                                        key={lang}
                                                                                        onClick={() => setSelectedLanguage(prev => ({ ...prev, [os.id]: lang }))}
                                                                                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all duration-200 ${isSelected
                                                                                                ? 'bg-blue-500 text-white shadow-[0_0_8px_rgba(59,130,246,0.3)]'
                                                                                                : 'text-gray-400 hover:text-white'
                                                                                            }`}
                                                                                    >
                                                                                        {lang === 'English' ? 'EN' : 'RU'}
                                                                                    </button>
                                                                                );
                                                                            })}
                                                                        </div>
                                                                    ) : (
                                                                        <span className="text-[11px] font-semibold text-gray-300">
                                                                            {currentLang === 'English' ? '🇬🇧 EN' : '🇷🇺 RU'}
                                                                        </span>
                                                                    )}
                                                                </div>

                                                                {/* Architecture */}
                                                                <div className="flex items-center gap-1.5 ml-auto">
                                                                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Tizim:</span>
                                                                    {availableArchs.length > 1 ? (
                                                                        <div className="flex gap-1 bg-black/40 p-0.5 rounded border border-white/5">
                                                                            {availableArchs.map(arch => {
                                                                                const isSelected = currentAr === arch;
                                                                                return (
                                                                                    <button
                                                                                        key={arch}
                                                                                        onClick={() => setSelectedArch(prev => ({ ...prev, [os.id]: arch }))}
                                                                                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all duration-200 ${isSelected
                                                                                                ? 'bg-blue-500 text-white shadow-[0_0_8px_rgba(59,130,246,0.3)]'
                                                                                                : 'text-gray-400 hover:text-white'
                                                                                            }`}
                                                                                    >
                                                                                        {arch}
                                                                                    </button>
                                                                                );
                                                                            })}
                                                                        </div>
                                                                    ) : (
                                                                        <span className="text-[11px] font-semibold text-gray-300">
                                                                            {currentAr}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Divider */}
                                                    <div className="h-px bg-white/5" />

                                                    {/* Target Audience */}
                                                    <div className="space-y-2">
                                                        <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                                            <Users className="w-4 h-4" style={{ color: os.accentColor }} />
                                                            <span>{t.os.targetAudience}</span>
                                                        </div>
                                                        <p className="text-gray-300 text-sm italic pl-6 border-l border-white/10">
                                                            {os.targetAudience}
                                                        </p>
                                                    </div>

                                                    {/* Product Keys (collapsible) */}
                                                    {os.productKeys && os.productKeys.length > 0 && (
                                                        <div className="pt-2 border-t border-white/5">
                                                            <button
                                                                onClick={() => setShowProductKeys(prev => ({ ...prev, [os.id]: !prev[os.id] }))}
                                                                className="flex items-center justify-between w-full gap-2 text-xs font-semibold text-amber-400/80 hover:text-amber-400 uppercase tracking-wider transition-colors duration-200 py-1"
                                                            >
                                                                <div className="flex items-center gap-2">
                                                                    <Key className="w-3.5 h-3.5" />
                                                                    <span>{t.os.productKeys}</span>
                                                                </div>
                                                                <span className={`text-[10px] border border-amber-500/30 rounded px-1.5 py-0.5 transition-transform duration-200 ${showProductKeys[os.id] ? 'rotate-180' : ''}`}>
                                                                    ▼
                                                                </span>
                                                            </button>
                                                            {showProductKeys[os.id] && (
                                                                <div className="mt-2 space-y-1.5">
                                                                    {os.productKeys.map((pk) => (
                                                                        <div key={pk.edition} className="flex items-center justify-between gap-2 bg-black/40 border border-amber-500/10 rounded-lg px-3 py-1.5">
                                                                            <div>
                                                                                <span className="text-[10px] text-amber-400/70 font-bold uppercase tracking-wider block">{pk.edition}</span>
                                                                                <span className="text-[11px] font-mono text-gray-300 select-all">{pk.key}</span>
                                                                            </div>
                                                                            <button
                                                                                onClick={() => navigator.clipboard.writeText(pk.key)}
                                                                                className="flex-shrink-0 p-1 text-gray-500 hover:text-amber-400 transition-colors"
                                                                                title="Copy"
                                                                            >
                                                                                <Copy className="w-3.5 h-3.5" />
                                                                            </button>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Download Action */}
                                                <div className="mt-8 pt-4 border-t border-white/5">
                                                    <a href={currentDownloadUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
                                                        <Button
                                                            className="w-full relative overflow-hidden group/btn"
                                                            variant="secondary"
                                                            style={{
                                                                background: isHovered ? `${os.accentColor}18` : 'rgba(255,255,255,0.05)',
                                                                border: `1px solid ${isHovered ? `${os.accentColor}30` : 'rgba(255,255,255,0.05)'}`,
                                                                color: isHovered ? '#ffffff' : '#e2e8f0',
                                                            }}
                                                        >
                                                            <Download className="w-4 h-4 mr-2 group-hover/btn:translate-y-0.5 transition-transform" />
                                                            <span>{t.os.downloadBtn}</span>
                                                        </Button>
                                                    </a>
                                                </div>
                                            </Card>
                                        </motion.div>
                                    );
                                })
                            ) : (
                                <div className="col-span-full py-20 text-center text-gray-500">
                                    <Info className="w-12 h-12 mx-auto mb-4 stroke-1 opacity-60" />
                                    Sizning so&apos;rovingiz bo&apos;yicha hech qanday operatsion tizim topilmadi.
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                )}

                {/* ===== ACTIVATION GUIDE SECTION ===== */}
                {activeCategory === 'Activation' && (
                    <div className="pb-20" id="activation">
                        <div className="mb-10 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6 text-orange-400" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black tracking-tight">
                                    <GradientText>Windows & Office Aktivatsiyasi</GradientText>
                                </h2>
                                <p className="text-gray-400 text-sm mt-1">Rasmiy Microsoft Activation Scripts (MAS) orqali bepul doimiy aktivatsiya</p>
                            </div>
                        </div>

                        {/* Warning banner */}
                        <div className="flex gap-4 p-5 mb-8 rounded-2xl bg-red-500/8 border border-red-500/20">
                            <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <h4 className="font-bold text-red-400">MUHIM: Oldin amalga oshiring</h4>
                                <div className="text-sm text-gray-300 space-y-1.5 pt-1">
                                    <p>PowerShell-ni <strong>Administrator</strong> huquqida ishga tushiring</p>
                                    <p>Skript ishlashi uchun <strong>Windows Firewall va Antivirusni vaqtincha o&apos;chiring</strong></p>
                                </div>
                            </div>
                        </div>

                        {/* Step 1: Run Script */}
                        <div className="space-y-10">
                            <ActivationStep number={1} title="Aktivatsiya skriptini ishga tushiring">
                                <p className="text-gray-400 text-sm mb-4">
                                    PowerShell (Admin) da quyidagi buyruqni bering. Skript avtomatik yuklanib ishga tushadi:
                                </p>
                                <CopyBlock text="irm get.activated.win | iex" />
                                <div className="mt-6 rounded-xl overflow-hidden border border-white/10">
                                    <Image src="/activate-1-command.png" alt="Buyruq PowerShell da" width={900} height={300} className="w-full object-cover" />
                                </div>
                            </ActivationStep>

                            {/* Windows Activation */}
                            <div className="pt-8 border-t border-white/5">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <span className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-sm font-bold">W</span>
                                    Windows Aktivatsiyasi
                                </h3>
                                <div className="space-y-8">
                                    <ActivationStep number={2} title="Menyudan [1] HWID – Windows ni tanlang">
                                        <p className="text-gray-400 text-sm mb-4">
                                            Skript ishga tushgandan so&apos;ng menyu ko&apos;rsatiladi. Klaviaturadan <kbd className="px-2 py-0.5 bg-white/10 border border-white/10 rounded text-xs font-mono">1</kbd> tugmasini bosib Windows aktivatsiyasini tanlang:
                                        </p>
                                        <div className="rounded-xl overflow-hidden border border-white/10">
                                            <Image src="/activate-win-select.png" alt="Windows 1 tanlangan" width={900} height={460} className="w-full object-cover" />
                                        </div>
                                    </ActivationStep>

                                    <ActivationStep number={3} title="Aktivatsiya yakunlanishini kuting">
                                        <p className="text-gray-400 text-sm mb-4">
                                            Bir necha soniya ichida aktivatsiya jarayoni tugaydi va quyidagi natija ko&apos;rsatiladi:
                                        </p>
                                        <div className="rounded-xl overflow-hidden border border-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.05)]">
                                            <Image src="/activate-win-done.png" alt="Windows aktivatsiya yakunlandi" width={900} height={280} className="w-full object-cover" />
                                        </div>
                                        <div className="mt-3 flex items-center gap-2 text-green-400 text-sm">
                                            <Check className="w-4 h-4" />
                                            <span>Windows muvaffaqiyatli va doimiy ravishda aktivatsiya qilinadi!</span>
                                        </div>
                                    </ActivationStep>
                                </div>
                            </div>

                            {/* Office Activation */}
                            <div className="pt-8 border-t border-white/5">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                    <span className="w-7 h-7 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 text-sm font-bold">O</span>
                                    Microsoft Office Aktivatsiyasi
                                </h3>
                                <p className="text-gray-400 text-sm mb-6">
                                    Office aktivatsiyasi uchun xuddi shu skriptdan foydalaniladi. Qayta ishlating yoki menyu ochiq bo&apos;lsa davom eting:
                                </p>
                                <div className="space-y-8">
                                    <ActivationStep number={4} title="Menyudan [2] Ohook – Office ni tanlang">
                                        <p className="text-gray-400 text-sm mb-4">
                                            Aktivatsiya menyusida <kbd className="px-2 py-0.5 bg-white/10 border border-white/10 rounded text-xs font-mono">2</kbd> tugmasini bosib Office bo&apos;limiga o&apos;ting:
                                        </p>
                                        <div className="rounded-xl overflow-hidden border border-white/10">
                                            <Image src="/activate-office-select.png" alt="Office 2 tanlangan" width={900} height={460} className="w-full object-cover" />
                                        </div>
                                    </ActivationStep>

                                    <ActivationStep number={5} title="[1] Install Ohook Office Activation ni tanlang">
                                        <p className="text-gray-400 text-sm mb-4">
                                            Office submenyusida <kbd className="px-2 py-0.5 bg-white/10 border border-white/10 rounded text-xs font-mono">1</kbd> tugmasini bosib aktivatsiyani o&apos;rnating:
                                        </p>
                                        <div className="rounded-xl overflow-hidden border border-white/10">
                                            <Image src="/activate-office-done.png" alt="Office aktivatsiya 1 tanlangan" width={900} height={360} className="w-full object-cover" />
                                        </div>
                                        <div className="mt-3 flex items-center gap-2 text-green-400 text-sm">
                                            <Check className="w-4 h-4" />
                                            <span>Microsoft Office doimiy ravishda aktivatsiya qilinadi!</span>
                                        </div>
                                    </ActivationStep>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </Section>
        </div>
    );
}

// ===== Helper Components =====

function ActivationStep({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
    return (
        <div className="space-y-4">
            <h4 className="text-base font-bold text-white flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-xs font-bold text-gray-300 flex-shrink-0">
                    {number}
                </span>
                {title}
            </h4>
            <div className="pl-10">
                {children}
            </div>
        </div>
    );
}

function CopyBlock({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group">
            <pre className="bg-black/50 border border-white/10 p-4 rounded-xl font-mono text-sm overflow-x-auto text-orange-400 pr-16 select-all">
                {text}
            </pre>
            <button
                onClick={handleCopy}
                className="absolute right-3 top-3 p-2 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-lg transition-all"
                title="Nusxa olish"
            >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
        </div>
    );
}
