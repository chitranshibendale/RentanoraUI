const paths = {
    chevronDown: [
        'm6 9 6 6 6-6',
    ],
    search: [
        'M21 21l-4.4-4.4',
        'M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
    ],
    pin: [
        'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z',
        'M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    ],
    arrow: [
        'M5 12h14',
        'm12 5 7 7-7 7',
    ],
    plus: [
        'M12 5v14',
        'M5 12h14',
    ],
    calendar: [
        'M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Z',
        'M7 2v4M17 2v4M3 10h18M7 14h2M15 14h2',
    ],
    chat: [
        'M21 11a9 9 0 0 1-9 9 11 11 0 0 1-4-.8L3 21l1.8-5A9 9 0 1 1 21 11Z',
    ],
};

export default function MarketplaceIcon({ name, className = '' }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`h-6 w-6 shrink-0 ${className}`}
        >
            {(paths[name] ?? paths.search).map(path => (
                <path key={path} d={path} />
            ))}
        </svg>
    );
}