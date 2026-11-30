import Image from 'next/image';

// Custom logos used on the /os page

export const KaliLogo = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="kali-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00c6ff" />
                <stop offset="100%" stopColor="#0072ff" />
            </linearGradient>
        </defs>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="url(#kali-grad)" strokeWidth="2" />
        <path d="M12 6v6m0 0l-3-3m3 3l3-3" stroke="url(#kali-grad)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 16c1.5 1.5 4.5 1.5 6 0" stroke="url(#kali-grad)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export const ParrotLogo = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="parrot-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="#00FF87" />
            </linearGradient>
        </defs>
        <path d="M12 2a10 10 0 00-7.07 17.07l2.83-2.83A6 6 0 1112 18v3.5a10 10 0 000-20z" fill="url(#parrot-grad)" />
        <circle cx="12" cy="12" r="3" fill="#00E5FF" opacity="0.3" />
    </svg>
);

export const BlackArchLogo = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="blackarch-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff0055" />
                <stop offset="100%" stopColor="#800020" />
            </linearGradient>
        </defs>
        <path d="M12 2L1 21h22L12 2zm0 5l7.5 12h-15L12 7z" fill="url(#blackarch-grad)" />
        <circle cx="12" cy="14" r="2" fill="#ff0055" />
    </svg>
);

export const Windows11Logo = () => (
    <div className="relative w-8 h-8 flex-shrink-0">
        <Image src="/win11.png" alt="Windows 11 Logo" fill className="object-contain" />
    </div>
);

export const Windows10Logo = () => (
    <div className="relative w-8 h-8 flex-shrink-0">
        <Image src="/win10.png" alt="Windows 10 Logo" fill className="object-contain" />
    </div>
);

export const Windows8Logo = () => (
    <div className="relative w-8 h-8 flex-shrink-0">
        <Image src="/win8.png" alt="Windows 8 Logo" fill className="object-contain" />
    </div>
);

export const Windows7Logo = () => (
    <div className="relative w-8 h-8 flex-shrink-0">
        <Image src="/win7.png" alt="Windows 7 Logo" fill className="object-contain" />
    </div>
);

export const CachyOSLogo = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="cachy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B00" />
                <stop offset="100%" stopColor="#FFA800" />
            </linearGradient>
        </defs>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10h-2c0 4.41-3.59 8-8 8s-8-3.59-8-8 3.59-8 8-8V2z" fill="url(#cachy-grad)" />
        <path d="M12 6a6 6 0 00-6 6h2a4 4 0 018 0h2a6 6 0 00-6-6z" fill="#FF6B00" />
        <circle cx="12" cy="12" r="2" fill="#FFA800" />
    </svg>
);

export const UbuntuLogo = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="ubuntu-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E95420" />
                <stop offset="100%" stopColor="#ff7900" />
            </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="10" stroke="url(#ubuntu-grad)" strokeWidth="2" />
        <circle cx="12" cy="6" r="2" fill="url(#ubuntu-grad)" />
        <circle cx="7" cy="15" r="2" fill="url(#ubuntu-grad)" />
        <circle cx="17" cy="15" r="2" fill="url(#ubuntu-grad)" />
        <path d="M12 9a3 3 0 00-2.82 2H8.1a5 5 0 017.8 0h-1.08A3 3 0 0012 9z" fill="url(#ubuntu-grad)" />
    </svg>
);

export const ArchLogo = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="arch-grad" x1="0%" y1="100%" x2="50%" y2="0%">
                <stop offset="0%" stopColor="#1793D1" />
                <stop offset="100%" stopColor="#33aadd" />
            </linearGradient>
        </defs>
        <path d="M12 2L1 21h4.5L12 9.5l6.5 11.5H23L12 2zm0 5l5 9H7l5-9z" fill="url(#arch-grad)" />
    </svg>
);

export const ManjaroLogo = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="manjaro-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#35BF5C" />
                <stop offset="100%" stopColor="#168039" />
            </linearGradient>
        </defs>
        <path d="M2 2h6v20H2V2zm8 0h6v8h-6V2zm0 10h6v10h-6V12zm8-10h4v20h-4V2z" fill="url(#manjaro-grad)" />
    </svg>
);

export const OmarchyLogo = () => (
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="omarchy-grad" x1="0%" y1="100%" x2="50%" y2="0%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
        </defs>
        <path d="M12 2L1 21h4.5L12 9.5l6.5 11.5H23L12 2zm0 5l5 9H7l5-9z" fill="url(#omarchy-grad)" />
        <path d="M12 11a3 3 0 100 6 3 3 0 000-6z" fill="#ffffff" opacity="0.8" />
    </svg>
);
