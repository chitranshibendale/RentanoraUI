const urls = {
    home: '/',
    about: '/about',
    signIn: '/signin',
    signUp: '/signup',
    authCallback: '/auth/callback',
    howItWorks: '/how-it-works',
    browse: '/browse',
    shop: '/shop',
    categories: '/#categories',
    listGuide: '/how-it-works#list-guide',
    whatsapp: 'https://wa.me/917795485656',
    help: '/help',
    privacy: '/privacy',
    earn: '/earn',
    influencerProgram: '/influencer-program',
    listItem: '/list-item',
    myListings: '/my-listings',
    listingDetails: '/listing/:listingId',
    checkout: '/checkout/:listingId',
    youtube: 'https://www.youtube.com/@rentanora',
    linkedin: 'https://www.linkedin.com/company/rentanora/',
    instagram: 'https://www.instagram.com/rentanora/',
};

export const listingDetailsUrl = listingId => `/listing/${encodeURIComponent(listingId)}`;
export const checkoutUrl = listingId => `/checkout/${encodeURIComponent(listingId)}`;

export default urls;