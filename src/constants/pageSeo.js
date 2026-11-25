import urls from './urls.js';

export const SITE_URL = 'https://rentanora.com/';

export const SEO_ROBOTS = {
    INDEX: 'index, follow',
    NO_INDEX: 'noindex, follow',
};

export const PAGE_SEO = {
    [urls.home]: {
        title: 'Rentanora | Affordable Rentals for Everyday Living',
        description:
            'Explore affordable rentals for clothing, furniture, electronics and appliances. Rent what you need or list your items on Rentanora.',
        indexable: true,
    },

    [urls.about]: {
        title: 'About Rentanora | Our Story and Vision',
        description:
            'Discover the story behind Rentanora and our vision for making renting and sharing everyday items easier.',
        indexable: true,
    },

    [urls.howItWorks]: {
        title: 'How Rentanora Works | Rent or List Your Items',
        description:
            'Learn how to rent items or list your own on Rentanora. Explore the steps for getting started as a renter or an owner.',
        indexable: true,
    },

    [urls.earn]: {
        title: 'Earn with Rentanora | Rent or Sell Your Items',
        description:
            'Learn how to earn by renting out or selling your items on Rentanora, and start listing today.',
        indexable: true,
    },

    [urls.privacy]: {
        title: 'Privacy Policy | Rentanora',
        description: 'How Rentanora collects, uses and protects your personal data.',
        indexable: true,
    },

    [urls.shop]: {
        title: 'Shop New | Rentanora',
        description:
            'Shop curated new outfits and complete looks on Rentanora. Coming soon.',
        indexable: false,
    },

    [urls.influencerProgram]: {
        title: 'Influencer Program | Rentanora Creator Club',
        description:
            'Join the Rentanora Influencer Program. Create reels, collaborate with Rentanora and earn from your content.',
        indexable: true,
    },


    [urls.listItem]: {
        title: 'List Your Item | Rentanora',
        description:
            'Rent out or sell your clothing, furniture, electronics and more on Rentanora.',
        indexable: true,
    },

    [urls.myListings]: {
        title: 'My Listings | Rentanora',
        description:
            'See the items you have listed on Rentanora and their review status.',
        indexable: false,
    },

    [urls.browse]: {
        title: 'Explore Rentals | Rentanora',
        description:
            'Explore clothing, furniture, electronics and appliances by category on Rentanora.',
        indexable: false,
    },

    [urls.help]: {
        title: 'Help & FAQs | Rentanora',
        description:
            'Find answers about Rentanora rentals, available categories, listing enquiries, payments, collection and returns. Contact our team on WhatsApp for help.',
        indexable: true,
    },

    [urls.signIn]: {
        title: 'Sign In | Rentanora',
        description:
            'Sign in to your Rentanora account to get started.',
        indexable: false,
    },

    [urls.signUp]: {
        title: 'Create an Account | Rentanora',
        description:
            'Create your Rentanora account to start renting and sharing items.',
        indexable: false,
    },
};

/**
 * Pages whose path ends with an id, matched by prefix. Not indexed: the
 * details page sets the listing title itself once it has loaded.
 */
export const DYNAMIC_PAGE_SEO = [
    {
        prefix: '/auth/callback',
        seo: { title: 'Signing in | Rentanora', description: 'Finishing sign-in to Rentanora.', indexable: false },
    },
    {
        prefix: '/listing/',
        seo: {
            title: 'Listing details | Rentanora',
            description: 'See the photos, details and price of this item on Rentanora.',
            indexable: false,
        },
    },
    {
        prefix: '/checkout/',
        seo: {
            title: 'Checkout | Rentanora',
            description: 'Review your item before payment on Rentanora.',
            indexable: false,
        },
    },
];

export const NOT_FOUND_SEO = {
    title: 'Page Not Found | Rentanora',
    description:
        'The requested Rentanora page could not be found.',
    indexable: false,
};