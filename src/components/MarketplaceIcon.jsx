const paths = {
    upload: [
        'M12 16V3',
        'm7 8 5-5 5 5',
        'M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
    ],
    coins: [
        'M12 6c0 1.66-2.24 3-5 3S2 7.66 2 6s2.24-3 5-3 5 1.34 5 3Z',
        'M2 6v5c0 1.66 2.24 3 5 3s5-1.34 5-3V6',
        'M2 11v5c0 1.66 2.24 3 5 3 1.02 0 1.97-.18 2.76-.49',
        'M22 12c0 1.66-2.24 3-5 3s-5-1.34-5-3 2.24-3 5-3 5 1.34 5 3Z',
        'M12 12v5c0 1.66 2.24 3 5 3s5-1.34 5-3v-5',
    ],
    users: [
        'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2',
        'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
        'M20 21v-2a4 4 0 0 0-3-3.87',
        'M16 3.13a4 4 0 0 1 0 7.75',
    ],
    wallet: [
        'M20 8V5a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h13a2 2 0 0 0 2-2v-3',
        'M2 7h16a2 2 0 0 1 2 2v1',
        'M16 10h5v6h-5a3 3 0 0 1 0-6Z',
        'M16 13h.01',
    ],
    shieldCheck: [
        'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z',
        'm9 12 2 2 4-4',
    ],
    tag: [
        'M20 13 13 20a2 2 0 0 1-2.83 0L3 12.83V4h8.83L20 10.17a2 2 0 0 1 0 2.83Z',
        'M7.5 7.5h.01',
    ],
    sliders: [
        'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h9M17 18h3',
        'M13 4v4M7 10v4M13 16v4',
    ],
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