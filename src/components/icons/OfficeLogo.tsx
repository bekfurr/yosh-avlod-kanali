export const OfficeLogo = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="office-tab-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#E04F5F" />
                <stop offset="100%" stopColor="#D83B01" />
            </linearGradient>
        </defs>
        <path d="M12 2L2 5v14l10 3 10-3V5L12 2z" fill="url(#office-tab-grad)" />
        <path d="M12 5.5l7 2.1v8.8l-7 2.1V5.5z" fill="#ffffff" opacity="0.8" />
    </svg>
);
