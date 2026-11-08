const userDisplayStrings = {
    brand: {
        name: 'rentanora',
    },
    header: {
        home: 'Home',
        about: 'About Us',
        howItWorks: 'How It Works',
        browse: 'Browse',
        listItem: 'List an Item',
        signIn: 'Sign In',
        navigationLabel: 'Main navigation',
        featureInProgress: 'Feature in progress',
        signedIn: 'Signed in',
        checkingSession: 'Checking session…',
        signOut: 'Sign Out',
        signingOut: 'Signing out…',
        signOutError: 'Could not sign out. Please try again.',
    },
    home: {
        title: 'Your next outfit. Yours to rent.',
        subtitle: 'Discover clothes for your special moments.',
        exploreClothes: 'Explore clothes',
    },
    footer: {
        aboutTitle: 'About Us',
        aboutDescription:
            'Rentanora is a rental marketplace for stylish, high-quality outfits for every occasion. Rent, list, and give fashion a longer, more sustainable life.',
        supportTitle: 'Support',
        help: 'Help & FAQs',
        contact: 'Contact Us',
        newsletterTitle: 'Stay in the Loop',
        newsletterDescription:
            'Get the latest outfits, deals and rental offers straight to your inbox.',
        emailLabel: 'Email address',
        emailPlaceholder: 'Enter your email',
        subscribe: 'Subscribe',
        newsletterUnavailable: 'Email subscriptions are coming soon.',
        followTitle: 'Follow Us',
        instagram: 'Instagram',
        youtube: 'YouTube',
        pinterest: 'Pinterest',
        linkedin: 'LinkedIn',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
        rentalPolicy: 'Rental Policy',
        sellerPolicy: 'Seller Policy',
        copyright: year => `© ${year} Rentanora. All rights reserved.`,
    },
    backendStatus: {
        checking: 'Checking backend connection…',
        connected: 'Backend connected successfully.',
        unavailable: 'Backend unavailable. Check that Spring Boot is running.',
    },
    clothing: {
        perDay: '/ day',
    },
    about: {
        eyebrow: 'ABOUT US',
        title: 'The Story Behind Rentanora',
        introduction:
            'A clothing rental marketplace being built to make dressing for special moments more accessible, affordable and thoughtful.',

        founderEyebrow: 'MEET THE FOUNDER',
        founderName: 'Chitranshi Bendale',
        founderRole: 'Founder, Rentanora',
        founderImageAlt: 'Chitranshi Bendale, founder of Rentanora',
        founderParagraphs: [
            'Hi, I’m Chitranshi, the founder of Rentanora. I’m building a simpler way for people to discover clothes to rent and for clothing owners to connect with local customers.',
            'We’re starting small, listening to our first users and improving the experience one step at a time.',
        ],

        highlights: [
            {
                id: 'problem',
                title: 'The Problem',
                description:
                    'Special-occasion outfits can be expensive and may spend more time in the wardrobe than being worn.',
            },
            {
                id: 'solution',
                title: 'Our Solution',
                description:
                    'Bring customers and clothing owners together through a simple local rental experience.',
            },
            {
                id: 'purpose',
                title: 'Our Purpose',
                description:
                    'Help people enjoy more outfit choices while giving existing clothes more opportunities to be worn.',
            },
            {
                id: 'vision',
                title: 'Our Vision',
                description:
                    'Build a dependable clothing rental community that grows through clear information and helpful service.',
            },
        ],

        stepsTitle: 'How Rentanora Works',
        steps: [
            {
                id: 'list',
                title: 'List',
                description: 'Owners share their outfits and rental details.',
            },
            {
                id: 'rent',
                title: 'Rent',
                description: 'Customers discover an outfit and request their dates.',
            },
            {
                id: 'repeat',
                title: 'Repeat',
                description: 'Wear, return and discover something for the next occasion.',
            },
        ],

        scopeTitle: 'Starting Local. Growing Thoughtfully.',
        scopeDescription:
            'Our initial focus is Bhopal, with clothing for women, men and children. We’re developing the rental experience step by step before expanding to more cities.',

        exploreOutfits: 'Explore Outfits',
    },
    howItWorks: {
        eyebrow: 'HOW IT WORKS',
        title: 'Rent or List Clothes in Simple Steps',
        introduction:
            'Discover an outfit for your next occasion or share clothing from your wardrobe with local customers.',
        navigationLabel: 'Rental guides',
        rentTab: 'Rent an Outfit',
        listTab: 'List Your Outfit',

        rentTitle: 'Rent an Outfit',
        rentDescription:
            'Find something you love, arrange your dates and return it after your occasion.',
        rentSteps: [
            {
                id: 'choose',
                icon: 'search',
                title: 'Explore & Choose',
                description: 'Discover clothing and review its size, location and rental price.',
            },
            {
                id: 'request',
                icon: 'calendar',
                title: 'Request Your Dates',
                description: 'Choose your rental dates and wait for the owner to confirm availability.',
            },
            {
                id: 'collect',
                icon: 'bag',
                title: 'Pay & Collect',
                description: 'After acceptance, pay the owner directly and arrange collection.',
            },
            {
                id: 'return',
                icon: 'return',
                title: 'Wear & Return',
                description: 'Enjoy your outfit and return it on the agreed date.',
            },
        ],

        listTitle: 'List Your Outfit',
        listDescription:
            'Give your clothing another moment by making it available to local customers.',
        listSteps: [
            {
                id: 'create',
                icon: 'bag',
                title: 'Add Your Outfit',
                description: 'Add clear photos, sizing, location and your daily rental price.',
            },
            {
                id: 'confirm',
                icon: 'calendar',
                title: 'Review Requests',
                description: 'Check the requested dates and accept when your outfit is available.',
            },
            {
                id: 'handover',
                icon: 'search',
                title: 'Confirm & Hand Over',
                description: 'Confirm receipt of payment and arrange collection with the customer.',
            },
            {
                id: 'receive',
                icon: 'return',
                title: 'Receive & Repeat',
                description: 'Check the returned outfit and prepare it for its next rental.',
            },
        ],
    },
    signIn: {
        submitting: 'Signing in…',
        success: 'You are signed in.',
        error: 'Unable to sign in. Check your email and password, then try again.',
        eyebrow: 'RENTANORA',
        headline: 'Rent, Wear and Share More',
        description:
            'Discover clothing for your special moments and give your wardrobe another story.',
        title: 'Welcome Back to Rentanora',
        subtitle: 'Sign in to rent and manage your outfits.',
        emailLabel: 'Email Address',
        emailPlaceholder: 'Enter your email',
        passwordLabel: 'Password',
        passwordPlaceholder: 'Enter your password',
        showPassword: 'Show password',
        hidePassword: 'Hide password',
        submit: 'Sign In',
        forgotPassword: 'Forgot Password?',
        continueWith: 'or continue with',
        google: 'Google',
        apple: 'Apple',
        noAccount: 'Don’t have an account?',
        signUp: 'Sign Up',
    },
};

export default userDisplayStrings;