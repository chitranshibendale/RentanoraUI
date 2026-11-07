const iconPaths = {
    search: (
        <>
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
        </>
    ),
    calendar: (
        <>
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M7 3v4M17 3v4M3 11h18" />
        </>
    ),
    bag: (
        <>
            <path d="M5 8h14l2 13H3L5 8Z" />
            <path d="M8 8V6a4 4 0 0 1 8 0v2" />
        </>
    ),
    return: (
        <>
            <path d="M20 11a8 8 0 1 0-2 7" />
            <path d="M20 4v7h-7" />
        </>
    ),
};

export default function GuideIcon({ name }) {
    return (
        <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {iconPaths[name]}
        </svg>
    );
}