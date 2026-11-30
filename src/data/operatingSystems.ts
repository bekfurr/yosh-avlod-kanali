import type { OperatingSystem } from '@/lib/types';
import {
    KaliLogo,
    ParrotLogo,
    BlackArchLogo,
    Windows11Logo,
    Windows10Logo,
    Windows8Logo,
    Windows7Logo,
    CachyOSLogo,
    UbuntuLogo,
    ArchLogo,
    ManjaroLogo,
    OmarchyLogo
} from '@/components/icons/OSLogos';

// Operating systems listed on the /os page.
// To add a new OS, append an object here (and a logo in components/icons/OSLogos.tsx if needed).
export const OPERATING_SYSTEMS: OperatingSystem[] = [
    {
        id: 'kali',
        name: 'Kali Linux',
        category: 'Cybersecurity',
        description: 'Kiberxavfsizlik, penetratsion testlar va zaifliklarni aniqlash uchun eng kuchli va mashhur Linux distributivi. Minglab maxsus xavfsizlik qurollari bilan jihozlangan.',
        downloadUrl: 'https://www.kali.org/get-kali/#kali-installer-images',
        targetAudience: 'Kiberxavfsizlik mutaxassislari, etika xakerlar (ethical hackers) va penetratsion testlovchilar.',
        tags: ['Security', 'Pen-testing', 'Debian'],
        accentColor: '#00c6ff',
        logo: KaliLogo,
        downloadSize: '~4.1 GB'
    },
    {
        id: 'parrot',
        name: 'Parrot Security OS',
        category: 'Cybersecurity',
        description: 'Xavfsizlik, maxfiylik va dasturiy ta\'minot yaratish uchun maxsus ishlab chiqilgan, tizim resurslariga juda yengil va qulay operatsion tizim.',
        downloadUrl: 'https://parrotsec.org/download/',
        targetAudience: 'Xavfsizlik tahlilchilari, dasturchilar, kriptografiya ixlosmandlari va shaxsiy daxlsizlik tarafdorlari.',
        tags: ['Privacy', 'Cybersec', 'MATE/KDE'],
        accentColor: '#00E5FF',
        logo: ParrotLogo,
        downloadSize: '~4.9 GB'
    },
    {
        id: 'blackarch',
        name: 'BlackArch Linux',
        category: 'Cybersecurity',
        description: 'Arch Linux-ga asoslangan, ichiga 2800 dan ortiq professional xavfsizlik va sinov vositalari o\'rnatilgan juda katta hajmli professional tizim.',
        downloadUrl: 'https://blackarch.org/downloads.html',
        targetAudience: 'Tajribali penetratsion testlovchilar, reverse-muhandislar va kiberxavfsizlik ekspertlari.',
        tags: ['Arch-based', 'Ultra-Heavy', 'Security'],
        accentColor: '#ff0055',
        logo: BlackArchLogo,
        downloadSize: '~22 GB'
    },
    {
        id: 'win11',
        name: 'Windows 11 Pro',
        category: 'Windows',
        description: 'Eng so\'nggi interfeys, mukammal o\'yin unumdorligi va yangilangan xavfsizlik tizimiga ega eng mashhur Microsoft operatsion tizimi.',
        downloadUrl: 'https://buzzheavier.com/piy2m79cwp6f',
        targetAudience: 'Kundalik foydalanuvchilar, geymerlar, ofis xodimlari va Windows ilovalari dasturchilari.',
        tags: ['Microsoft', 'Gaming', 'User-Friendly'],
        accentColor: '#0078D4',
        logo: Windows11Logo,
        downloadSize: '~5.4 GB',
        variants: [
            { language: 'English', architecture: '64-bit', downloadUrl: 'https://zerofs.link/f/g8zr3R8/', downloadSize: '~5.4 GB' },
            { language: 'Russian', architecture: '64-bit', downloadUrl: 'https://zerofs.link/f/bvW3TDk/', downloadSize: '~5.4 GB' }
        ]
    },
    {
        id: 'win11-ltsc',
        name: 'Windows 11 Enterprise LTSC',
        category: 'Windows',
        description: 'Ortiqcha keraksiz dasturlar (bloatware) va keraksiz foniy jarayonlarsiz, uzoq yillik rasmiy yordamga va yuqori barqarorlikka ega korporativ tizim.',
        downloadUrl: 'https://buzzheavier.com/2gtemvaqgfm3',
        targetAudience: 'Tizim administratorlari, optimal tezlikni istovchi geymerlar va barqaror ish muhitini qadrlovchilar.',
        tags: ['LTSC 2024', 'Bloat-Free', 'Stability'],
        accentColor: '#0086F0',
        logo: Windows11Logo,
        downloadSize: '~4.8 GB',
        variants: [
            { language: 'English', architecture: '64-bit', downloadUrl: 'https://buzzheavier.com/2gtemvaqgfm3', downloadSize: '' }
        ]
    },
    {
        id: 'win10',
        name: 'Windows 10 Pro / Home',
        category: 'Windows',
        description: 'Ko\'plab foydalanuvchilar tomonidan eng qulay va sinovdan o\'tgan, o\'yinlar va eski dasturlar bilan mukammal mos keluvchi operatsion tizim.',
        downloadUrl: 'https://buzzheavier.com/fuxscqu93mnn',
        targetAudience: 'Barqarorlikni xohlovchilar, eski kompyuter egalari va geymerlar.',
        tags: ['Microsoft', 'Popular', 'Classic'],
        accentColor: '#00A4EF',
        logo: Windows10Logo,
        downloadSize: '~5.7 GB',
        variants: [
            { language: 'English', architecture: '64-bit', downloadUrl: 'https://buzzheavier.com/fuxscqu93mnn', downloadSize: '~5.7 GB' },
            { language: 'English', architecture: '32-bit', downloadUrl: 'https://buzzheavier.com/4wlxz1qpf5vm', downloadSize: '~3.9 GB' },
            { language: 'Russian', architecture: '64-bit', downloadUrl: 'https://buzzheavier.com/nltq3kxobqyy', downloadSize: '~5.7 GB' },
            { language: 'Russian', architecture: '32-bit', downloadUrl: 'https://buzzheavier.com/kkonwh2ajbyb', downloadSize: '~3.9 GB' }
        ]
    },
    {
        id: 'win10-ltsc',
        name: 'Windows 10 Enterprise LTSC',
        category: 'Windows',
        description: 'Minimal tizim resurslari talab qiladigan, keraksiz Microsoft bloatware dasturlarisiz va uzoq yillik rasmiy xavfsizlik yangilanishlariga ega bo\'lgan Windows 10 versiyasi.',
        downloadUrl: 'https://buzzheavier.com/5eerq83cpgwi',
        targetAudience: 'Eski yoki past ko\'rsatkichli noutbuk va kompyuter egalari, shuningdek barqarorlikni birinchi o\'ringa qo\'yuvchilar.',
        tags: ['LTSC 2021', 'Lightweight', 'Enterprise'],
        accentColor: '#00B7C3',
        logo: Windows10Logo,
        downloadSize: '~4.3 GB',
        variants: [
            { language: 'English', architecture: '64-bit', downloadUrl: 'https://buzzheavier.com/5eerq83cpgwi', downloadSize: '' }
        ]
    },
    {
        id: 'win11-arm',
        name: 'Windows 11 ARM',
        category: 'Windows',
        description: 'ARM arxitekturali qurilmalar (Surface Pro X, Snapdragon PC, Apple Silicon VM) uchun optimallashtirilgan Windows 11 rasmiy ISO fayli.',
        downloadUrl: 'https://software-static.download.prss.microsoft.com/dbazure/888969d5-f34g-4e03-ac9d-1f9786c66749/26200.6584.250915-1905.25h2_ge_release_svc_refresh_CLIENT_CONSUMER_A64FRE_en-us.iso',
        targetAudience: 'Snapdragon qurilma egalari, Surface Pro X / Surface Pro 9 (ARM) va ARM arxitekturali virtualizatsiya muhitlari.',
        tags: ['ARM64', 'Microsoft', 'Surface'],
        accentColor: '#6E40C9',
        logo: Windows11Logo,
        downloadSize: '~5.6 GB',
        variants: [
            { language: 'English', architecture: 'ARM64', downloadUrl: 'https://software-static.download.prss.microsoft.com/dbazure/888969d5-f34g-4e03-ac9d-1f9786c66749/26200.6584.250915-1905.25h2_ge_release_svc_refresh_CLIENT_CONSUMER_A64FRE_en-us.iso', downloadSize: '~5.6 GB' },
            { language: 'Russian', architecture: 'ARM64', downloadUrl: 'https://software-static.download.prss.microsoft.com/dbazure/888969d5-f34g-4e03-ac9d-1f9786c66749/26200.6584.250915-1905.25h2_ge_release_svc_refresh_CLIENT_CONSUMER_A64FRE_ru-ru.iso', downloadSize: '~5.6 GB' }
        ]
    },
    {
        id: 'win81',
        name: 'Windows 8.1',
        category: 'Windows',
        description: 'Windows 7 va 10 o\'rtasidagi klassik versiya. Eski dasturlar bilan mukammal mos keladi. ISO yuklab olgandan so\'ng mahsulot kalitini qo\'llang.',
        downloadUrl: 'https://buzzheavier.com/2i65axai8pao',
        targetAudience: 'Eski dasturiy ta\'minot bilan ishlash zarur bo\'lganlar va klassik Windows interfeysi tarafdorlari.',
        tags: ['Classic', 'Legacy', '32/64-bit'],
        accentColor: '#0277BD',
        logo: Windows8Logo,
        downloadSize: '~4.0 GB',
        variants: [
            { language: 'English', architecture: '64-bit', downloadUrl: 'https://buzzheavier.com/2i65axai8pao', downloadSize: '~4.0 GB' },
            { language: 'English', architecture: '32-bit', downloadUrl: 'https://buzzheavier.com/ddhrb4eax1x1', downloadSize: '~2.8 GB' },
            { language: 'Russian', architecture: '64-bit', downloadUrl: 'https://zerofs.link/f/bOi9D_hBQaUfaZVn4FKLdsAa8co_6bVsmtFj1LckoO1MPyBNpKnSxqIS0opPzI6wynA/', downloadSize: '~4.0 GB' },
            { language: 'Russian', architecture: '32-bit', downloadUrl: 'https://zerofs.link/f/M6BI4XXfRVeI6IPzEIkgDXPVApSq0FANyAK8bEozNAE5QN0CivxO1Hm5nbYO7Ls1OLY/', downloadSize: '~2.8 GB' }
        ],
        productKeys: [
            { edition: 'Core', key: '334NH-RXG76-64THK-C7CKG-D3VPT' },
            { edition: 'Core N', key: '6NPQ8-PK64X-W4WMM-MF84V-RGB89' },
            { edition: 'Core Single Language', key: 'Y9NXP-XT8MV-PT9TG-97CT3-9D6TC' },
            { edition: 'Pro', key: 'XHQ8N-C3MCJ-RQXB6-WCHYG-C9WKB' },
            { edition: 'Pro N', key: 'JRBBN-4Q997-H4RM2-H3B7W-Q68KC' }
        ]
    },
    {
        id: 'win7',
        name: 'Windows 7 SP1',
        category: 'Windows',
        description: 'Barcha zamonlarning eng mashhur Windows versiyasi. Qadimiy kompyuterlar va eski dasturiy ta\'minot uchun hamon eng ishonchli tanlov.',
        downloadUrl: 'https://buzzheavier.com/lllag2h2ucql',
        targetAudience: 'Juda eski kompyuter egalari, retro dasturlar va o\'yinlar ishqibozlari.',
        tags: ['Legacy', 'Classic', 'SP1'],
        accentColor: '#1565C0',
        logo: Windows7Logo,
        downloadSize: '~3.1 GB',
        variants: [
            { language: 'English', architecture: '64-bit', downloadUrl: 'https://buzzheavier.com/lllag2h2ucql', downloadSize: '~3.1 GB' },
            { language: 'English', architecture: '32-bit', downloadUrl: 'https://buzzheavier.com/wru8ac6nwk2x', downloadSize: '~2.4 GB' },
            { language: 'Russian', architecture: '64-bit', downloadUrl: 'https://zerofs.link/f/XsmotsH_4CNUIl8k1-p2VN10LreJHgQhGCKoo7KY80Qbz2Ltn_9xegsiIC_IfjQsMro/', downloadSize: '~3.1 GB' },
            { language: 'Russian', architecture: '32-bit', downloadUrl: 'https://zerofs.link/f/DS3eFKYXF1ZsRZHyi3PmPp89qxAx-jajMOIICgvCcK9kO3X_JChfD1q1RLTUEZdR0Rg/', downloadSize: '~2.4 GB' }
        ]
    },
    {
        id: 'cachyos',
        name: 'CachyOS',
        category: 'General',
        description: 'Tezlik va unumdorlik uchun optimallashtirilgan kernel va CPU schedulers bilan jihozlangan, eng so\'nggi x86-64-v3/v4 arxitekturalarini qo\'llab-quvvatlovchi zamonaviy Arch-distro.',
        downloadUrl: 'https://cachyos.org/download/',
        targetAudience: 'O\'yin o\'ynovchilar (gamers), video montaj qiluvchilar va tizimning maksimal tezligidan bahramand bo\'lmoqchi bo\'lganlar.',
        tags: ['Performance', 'Arch-based', 'Optimized'],
        accentColor: '#FF6B00',
        logo: CachyOSLogo,
        downloadSize: '~2.8 GB'
    },
    {
        id: 'ubuntu',
        name: 'Ubuntu Desktop',
        category: 'General',
        description: 'Dunyodagi eng ko\'p ishlatiladigan, juda katta hamjamiyatga va dasturlar omboriga ega, o\'rnatish va ishlatish juda oson bo\'lgan Linux distributivi.',
        downloadUrl: 'https://ubuntu.com/download/desktop',
        targetAudience: 'Linux dunyosiga endi kirgan yangi o\'rganuvchilar, server/web dasturchilar va umumiy foydalanuvchilar.',
        tags: ['LTS', 'Beginner', 'Popular'],
        accentColor: '#E95420',
        logo: UbuntuLogo,
        downloadSize: '~4.1 GB'
    },
    {
        id: 'arch',
        name: 'Arch Linux',
        category: 'General',
        description: 'Tizimni noldan boshlab har bir detalini o\'zingiz yig\'ishingiz imkonini beruvchi, minimalist, rolling-release (doimiy eng yangi paketlar) distributivi.',
        downloadUrl: 'https://archlinux.org/',
        targetAudience: 'Linux operatsion tizimi qanday ishlashini mukammal o\'rganishni istaganlar va minimalist tizim yig\'uvchilar.',
        tags: ['DIY', 'Rolling Release', 'Minimalist'],
        accentColor: '#1793D1',
        logo: ArchLogo,
        downloadSize: '~1.1 GB'
    },
    {
        id: 'manjaro',
        name: 'Manjaro Linux',
        category: 'General',
        description: 'Arch Linux qudrati va rolling-release tizimini sodda, grafik interfeysli o\'rnatuvchi bilan birlashtirgan, foydalanishga tayyor mukammal tizim.',
        downloadUrl: 'https://manjaro.org/products/download/x86',
        targetAudience: 'Arch Linux paketlaridan oddiy va xavfsiz foydalanishni, barqaror o\'yin va dasturlash muhitiga ega bo\'lishni istovchilar.',
        tags: ['Arch-based', 'Graphical', 'Stable-Rolls'],
        accentColor: '#35BF5C',
        logo: ManjaroLogo,
        downloadSize: '~3.4 GB'
    },
    {
        id: 'omarchy',
        name: 'Omarchy Linux',
        category: 'General',
        description: 'Arch Linux-ga asoslangan, pre-konfiguratsiya qilingan (oldindan sozlangan) va chiroyli dizaynga ega o\'zbek hamjamiyati uchun ajoyib, yengil va qulay distributiv.',
        downloadUrl: 'https://iso.omarchy.org/omarchy-3.8.2.iso',
        targetAudience: 'Arch Linux-ni sozlashga vaqt sarflamay, noldan tayyor va tezkor ishga tushadigan tizimni xohlovchilar hamda mahalliy hamjamiyat a\'zolari.',
        tags: ['Custom Arch', 'Local Spin', 'Out-Of-Box'],
        accentColor: '#8B5CF6',
        logo: OmarchyLogo,
        downloadSize: '~2.5 GB'
    }
];
