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
        title: 'Rent what you need.',
        titleSecondLine: 'Share what you own.',
        subtitle:
            'Furniture, electronics, clothing, homes and more. Find your next rental in one place.',

        heroImageAlt:
            'An armchair, side table and camera representing everyday rentals',

        search: {
            label: 'Search rentals',
            placeholder: 'What would you like to rent?',
            locationLabel: 'Rental location',
            locationPlaceholder: 'Choose location',
            submit: 'Search',
        },

        categoriesTitle: 'What would you like to rent?',
        categoriesSubtitle: 'Choose a category to start exploring.',

        categories: [
            {
                id: 'furniture',
                title: 'Furniture',
                imageAlt: 'Comfortable seating and a wooden table',
            },
            {
                id: 'electronics',
                title: 'Electronics',
                imageAlt: 'A television, camera and headphones',
            },
            {
                id: 'appliances',
                title: 'Appliances',
                imageAlt: 'A refrigerator and washing machine',
            },
            {
                id: 'homes-spaces',
                title: 'Homes & Spaces',
                imageAlt: 'A bright furnished apartment',
            },
            {
                id: 'clothing',
                title: 'Clothing & Accessories',
                imageAlt: 'A dress and handbag',
            },
            {
                id: 'tools-equipment',
                title: 'Tools & Equipment',
                imageAlt: 'A drill, toolbox and ladder',
            },
            {
                id: 'vehicles',
                title: 'Vehicles',
                imageAlt: 'A bicycle and scooter',
            },
            {
                id: 'sports-outdoors',
                title: 'Sports & Outdoors',
                imageAlt: 'A camping tent and sports equipment',
            },
        ],

        ownerTitle: 'Something sitting unused?',
        ownerDescription:
            'Give your belongings a second life. List them on Rentanora.',
        ownerButton: 'List an item',
        ownerImageAlt:
            'An armchair, camera and plant ready for their next home',

        stepsTitle: 'Renting made simple',
        steps: [
            {
                id: 'explore',
                title: 'Explore a category',
                description:
                    'Browse rental categories to find what you need.',
            },
            {
                id: 'find',
                title: 'Find your rental',
                description:
                    'Compare listings, locations and rental details.',
            },
            {
                id: 'connect',
                title: 'Connect with the owner',
                description:
                    'Confirm availability, dates and rental arrangements.',
            },
        ],

        exploreClothes: 'Explore Clothing',
    },
    footer: {
        aboutTitle: 'About Us',
        aboutDescription:
            'Rentanora brings renters and item owners together. Find what you need, share what you own and give everyday items more opportunities to be used.',
        supportTitle: 'Support',
        help: 'Help & FAQs',
        contact: 'Contact Us',
        newsletterTitle: 'Stay in the Loop',
        newsletterDescription:
            'Get updates on new listings, categories and rental offers.',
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
                'A rental marketplace being built to help people access what they need without buying everything they use.',

            founderEyebrow: 'MEET THE FOUNDER',
            founderName: 'Chitranshi Bendale',
            founderRole: 'Founder, Rentanora',
            founderImageAlt: 'Chitranshi Bendale, founder of Rentanora',

            founderParagraphs: [
                'Hi, I’m Chitranshi, the founder of Rentanora. I’m building a simpler way for people to find items to rent and for owners to connect with local customers.',
                'From furniture and electronics to clothing, appliances and tools, our vision goes beyond a single category. We’re starting small, listening to our first users and improving the experience one step at a time.',
            ],

            highlights: [
                {
                    id: 'problem',
                    title: 'The Problem',
                    description:
                        'Buying something for occasional use can be expensive, while many useful items spend most of their time sitting unused.',
                },
                {
                    id: 'solution',
                    title: 'Our Solution',
                    description:
                        'Bring renters and item owners together through a simple local rental marketplace.',
                },
                {
                    id: 'purpose',
                    title: 'Our Purpose',
                    description:
                        'Help people access more while making better use of items that already exist.',
                },
                {
                    id: 'vision',
                    title: 'Our Vision',
                    description:
                        'Build a rental community across categories, supported by clear information and helpful service.',
                },
            ],

            stepsTitle: 'How Rentanora Works',
            steps: [
                {
                    id: 'list',
                    title: 'List',
                    description:
                        'Owners share their items, photos, availability and rental details.',
                },
                {
                    id: 'rent',
                    title: 'Rent',
                    description:
                        'Renters explore listings and request the dates they need.',
                },
                {
                    id: 'repeat',
                    title: 'Repeat',
                    description:
                        'Use the item, return it as agreed and make it available for its next rental.',
                },
            ],

            scopeTitle: 'Starting Local. Growing Thoughtfully.',
            scopeDescription:
                'Our initial focus is Bhopal. We’re building the rental experience step by step, with a vision that spans categories and grows to serve more communities.',

            exploreOutfits: 'Explore Listings',
        },

    howItWorks: {
        eyebrow: 'HOW IT WORKS',
        title: 'Rent or List Anything in Simple Steps',
        introduction:
            'Find an item for your next project, everyday needs or a special occasion—or offer your own items for others to rent.',
        navigationLabel: 'Rental guides',
        rentTab: 'Rent an Item',
        listTab: 'List Your Item',

        rentTitle: 'Rent an Item',
        rentDescription:
            'Explore available listings, arrange your rental dates and return the item as agreed.',
        rentSteps: [
            {
                id: 'choose',
                icon: 'search',
                title: 'Explore & Choose',
                description:
                    'Browse listings and review the item’s details, condition, location and rental price.',
            },
            {
                id: 'request',
                icon: 'calendar',
                title: 'Request Your Dates',
                description:
                    'Choose your rental dates and wait for the owner to confirm availability.',
            },
            {
                id: 'collect',
                icon: 'bag',
                title: 'Pay & Collect',
                description:
                    'After acceptance, agree on payment and arrange collection with the owner.',
            },
            {
                id: 'return',
                icon: 'return',
                title: 'Use & Return',
                description:
                    'Use the item with care and return it in the agreed condition and on the agreed date.',
            },
        ],

        listTitle: 'List Your Item',
        listDescription:
            'Give items you own more opportunities to be used by making them available to local renters.',
        listSteps: [
            {
                id: 'create',
                icon: 'bag',
                title: 'Add Your Item',
                description:
                    'Add clear photos, an accurate description, condition, location and rental price.',
            },
            {
                id: 'confirm',
                icon: 'calendar',
                title: 'Review Requests',
                description:
                    'Check the requested dates and accept when your item is available.',
            },
            {
                id: 'handover',
                icon: 'search',
                title: 'Confirm & Hand Over',
                description:
                    'Agree on payment, collection and return arrangements with the renter.',
            },
            {
                id: 'receive',
                icon: 'return',
                title: 'Receive & Repeat',
                description:
                    'Check the returned item and prepare it for its next rental.',
            },
        ],
    },
    signIn: {
        submitting: 'Signing in…',
        success: 'You are signed in.',
        error: 'Unable to sign in. Check your email and password, then try again.',
        eyebrow: 'RENTANORA',
        headline: 'Rent, Use and Share More',
        description:
            'Find what you need or give items you own a new purpose by sharing them with others.',
        title: 'Welcome Back to Rentanora',
        subtitle: 'Sign in to explore rentals and manage your account.',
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