import {
    RENT_PRICE_PERCENT_OF_ORIGINAL,
    RENTAL_PERIOD_DAYS,
    RENTANORA_SHARE_PERCENT,
    SELLER_SHARE_PERCENT,
} from './listItemOptions.js';

const RENTAL_PERIOD = `${RENTAL_PERIOD_DAYS} days`;
const RENTAL = `${RENTAL_PERIOD_DAYS}-day rental`;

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
        earn: 'Earn with Rentanora',
        influencerProgram: 'Influencer Program',
        checkingSession: 'Checking session…',
        signOut: 'Sign Out',
        signingOut: 'Signing out…',
        signOutError: 'Could not sign out. Please try again.',
        myListings: 'My Listings',
    },
    shop: {
        badge: 'Coming soon',
        title: 'Shop New',
        description:
            'Curated new outfits and complete looks, from tops and bottoms to jewellery, shoes and bags, ' +
            'that you can buy as a set or piece by piece. We’re putting the first collection together now.',
        rentButton: 'Explore rentals',
        homeButton: 'Back to home',
    },
    googleSignIn: {
        button: 'Continue with Google',
        redirecting: 'Opening Google…',
        or: 'or',
        signingIn: 'Signing you in…',
        failedTitle: 'Google sign-in didn’t finish',
        failedText: 'Please try again, or sign in with your email and password.',
        backToSignIn: 'Back to sign in',
    },
    account: {
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        menuTitle: 'Menu',
        title: 'My account',
        detailsTitle: 'Your details',
        fullName: 'Full name',
        email: 'Email',
        phone: 'Phone',
        city: 'City',
        state: 'State',
        country: 'Country',
        pincode: 'Pincode',
        notProvided: 'Not provided',
    },
    myListings: {
        title: 'My Listings',
        description: 'Items you have listed on Rentanora and where they are in review.',
        listAnother: 'List an Item',
        loading: 'Loading your listings…',
        loadFailed: 'We couldn’t load your listings. Please try again.',
        retry: 'Try again',
        emptyTitle: 'You haven’t listed anything yet',
        emptyDescription: 'List an item to rent it out or sell it on Rentanora.',
        forRent: 'For rent',
        forSale: 'For sale',
        rentalPeriod: ` for ${RENTAL_PERIOD}`,
        customerPays: 'Customers pay',
        earningsToggle: 'How you earn',
        earningsTitle: 'How you earn from rentals',
        earningsSteps: [
            {
                value: `${RENT_PRICE_PERCENT_OF_ORIGINAL}%`,
                label: `Customers pay ${RENT_PRICE_PERCENT_OF_ORIGINAL}% of your item’s original price for a ${RENTAL}.`,
            },
            {
                value: `${SELLER_SHARE_PERCENT}%`,
                label: `You earn ${SELLER_SHARE_PERCENT}% of every rental.`,
            },
            {
                value: `${RENTANORA_SHARE_PERCENT}%`,
                label: `Rentanora keeps ${RENTANORA_SHARE_PERCENT}% for running the marketplace and finding renters.`,
            },
        ],
        listedOn: date => `Listed ${date}`,
        photoAlt: title => `Photo of ${title}`,
        categories: {
            CLOTHING: 'Clothing',
        },
        statuses: {
            PENDING_REVIEW: 'In review',
            ACTIVE: 'Live',
            PAUSED: 'Paused',
            SOLD: 'Sold',
            REMOVED: 'Removed',
        },
    },
    home: {
        title: 'Shop looks you’ll love.',
        titleSecondLine: 'Rent what you need.',
        titleThirdLine: 'Share what you own.',
        subtitle:
            'A complete marketplace for fashion, furniture, electronics and appliances.',

        heroImageAlt:
            'An armchair, side table and camera representing everyday rentals',

        actionsLabel: 'Shop, rent or list',
        actions: {
            shop: { title: 'Shop New', description: 'Buy new and keep it.' },
            rent: { title: 'Rent', description: 'Use it, then return it.' },
            list: { title: 'List & Earn', description: 'Become a seller or rental owner.' },
        },

        completeLook: {
            title: 'Shop the',
            titleSecondLine: 'Complete Look',
            description: 'Curated, matching outfits with clothing, accessories and more.',
            button: 'Shop the Full Outfit',
            imageAlt:
                'A woman in an embroidered ethnic outfit beside its matching kurta, palazzo, jhumkas, handbag and juttis',
        },

        categoriesTitle: 'What would you like to rent?',

        categories: [
            {
                id: 'clothing',
                title: 'Clothing & Accessories',
                imageAlt: 'A dress and handbag',
            },
            {
                id: 'furniture',
                title: 'Furniture',
                imageAlt: 'Comfortable seating and a wooden table',
            },
            {
                id: 'electronics-appliances',
                title: 'Electronics & Appliances',
                imageAlt: 'A television, camera and headphones',
            },
        ],

        ownerTitle: 'Have something others could use?',
        ownerDescription:
            'Give your unused items a new purpose. Help someone rent affordably while creating an opportunity to earn.',
        ownerButton: 'List an item',
        ownerImageAlt:
            'An armchair, camera and plant representing items owners can share',

        stepsTitle: 'A simpler way to rent',
        steps: [
            {
                id: 'explore',
                title: 'Choose your category',
                description:
                    'Explore the things you need for your home, plans or everyday life.',
            },
            {
                id: 'find',
                title: 'Find your budget fit',
                description:
                    'Review rental prices, locations and item details to find an option that suits you.',
            },
            {
                id: 'connect',
                title: 'Agree and arrange',
                description:
                    'Connect with the owner to confirm availability, rental costs and collection arrangements.',
            },
        ],

        exploreClothes: 'Explore Clothing',
    },
    help: {
        eyebrow: 'HERE TO HELP',
        title: 'Help & Frequently Asked Questions',
        description:
            'Find answers about exploring rentals, listing items and getting started with Rentanora.',

        items: [
            {
                id: 'about-rentanora',
                question: 'What is Rentanora?',
                answer:
                    'Rentanora is a rental marketplace that brings renters and item owners together. Our goal is to make everyday needs more affordable by helping people rent what they need and share what they own.',
            },
            {
                id: 'available-categories',
                question: 'What can I rent on Rentanora?',
                answer:
                    'You can browse Clothing & Accessories, Furniture, and Electronics & Appliances. New items appear as owners list them.',
            },
            {
                id: 'rental-availability',
                question: 'How do I check whether an item is available?',
                answer:
                    'Open Clothing & Accessories and explore the listings. Contact us on WhatsApp with the item name, your city and your preferred rental dates so we can help with your enquiry.',
            },
            {
                id: 'rental-pricing',
                question: 'How much does renting cost?',
                answer:
                    'Rental prices vary by item and rental duration. Check the price shown on the listing and confirm the total cost, rental period and any additional charges before making arrangements.',
            },
            {
                id: 'list-an-item',
                question: 'How can I list my own item?',
                answer:
                    'Contact us on WhatsApp with the item details, photos, city and your expected rental price. We can explain the current listing process and which categories are accepting enquiries.',
            },
            {
                id: 'payments-deposits',
                question: 'How do payments and security deposits work?',
                answer:
                    'Online checkout is not currently available on Rentanora. Confirm payment arrangements and whether a refundable security deposit applies before agreeing to a rental.',
            },
            {
                id: 'collection-return',
                question: 'How are collection and returns arranged?',
                answer:
                    'Confirm the collection location, return date and any delivery options before the rental begins. Arrangements can vary by item and owner.',
            },
            {
                id: 'changes-cancellations',
                question: 'What if I need to change or cancel a rental?',
                answer:
                    'Contact the owner as early as possible. Confirm cancellation, refund and date-change terms before agreeing to rent, as these can vary between arrangements.',
            },
            {
                id: 'rental-problem',
                question: 'What should I do if there is a problem?',
                answer:
                    'Contact us on WhatsApp with the item name and a description of the issue. Include relevant photos where helpful so we can understand your enquiry.',
            },
        ],

        contactTitle: 'Still have a question?',
        contactDescription:
            'Chat with us on WhatsApp for help with listings, availability or getting started.',
        contactButton: 'Chat with us on WhatsApp',
        browseButton: 'Explore categories',
    },
    footer: {
        aboutTitle: 'About Us',
        aboutDescription:
            'Make your budget go further with Rentanora. Explore affordable rental options for everyday needs, or share what you own with others.',
        supportTitle: 'Support',
        help: 'Help & FAQs',
        contact: 'Contact Us',
        newsletterTitle: 'Stay in the Loop',
        newsletterDescription:
            'Follow Rentanora for updates on new listings, rental options and more.',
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
    privacy: {
        title: 'Privacy Policy',
        updated: 'Last updated: 26 November 2026',
        intro:
            'Rentanora (“we”, “us”) runs rentanora.com, a marketplace where people rent and list clothing and other ' +
            'items. This policy explains what personal data we collect, why we collect it and the choices you have. ' +
            'It is written to follow India’s Digital Personal Data Protection Act, 2023.',
        sections: [
            {
                title: 'Information we collect',
                items: [
                    'Account details you give us: your name, email address, phone number, city, state, country and pincode. ' +
                    'Your password is stored only in a secure, one-way encrypted form; nobody at Rentanora can see it.',
                    'If you sign in with Google: the name and email address on your Google account.',
                    'Listings you create: item details, prices and photos.',
                    'Messages you send us on WhatsApp, for example about orders, trials or the influencer programme.',
                    'Basic technical data, such as IP address and browser type, needed to run and secure the site. We keep ' +
                    'your sign-in session in your browser’s storage. We do not use advertising cookies or trackers.',
                ],
            },
            {
                title: 'How we use it',
                items: [
                    'To create and secure your account and verify your email address.',
                    'To publish your listings and handle rentals, trials and purchases.',
                    'To contact you about your account, orders and listings.',
                    'To prevent fraud and misuse, and to meet our legal obligations.',
                ],
                note: 'We do not sell your personal data.',
            },
            {
                title: 'What other people can see',
                text:
                    'Published listings show the item’s title, photos, details and price. Your name, email address, phone ' +
                    'number and address are not shown on listings.',
            },
            {
                title: 'Who we share it with',
                text:
                    'Only with services that run Rentanora on our behalf: Amazon Web Services (hosting, storage, sign-in and ' +
                    'emails), Google (if you choose Google sign-in) and WhatsApp (when you message us). We may also share ' +
                    'data when the law requires it.',
            },
            {
                title: 'Where it is stored and how it is protected',
                text:
                    'Your data is stored with Amazon Web Services in the United States. It is encrypted in transit (HTTPS) ' +
                    'and access is restricted to what is needed to run the service.',
            },
            {
                title: 'How long we keep it',
                text:
                    'We keep your data while your account is active. If you ask us to delete your account, we delete or ' +
                    'anonymise your personal data within a reasonable time, unless the law requires us to keep it.',
            },
            {
                title: 'Your rights',
                text:
                    'You can ask to access, correct or delete your personal data, withdraw your consent, nominate someone ' +
                    'to act for you, or raise a complaint. Contact us using the details below.',
            },
            {
                title: 'Children',
                text: 'Rentanora is meant for people aged 18 and over.',
            },
            {
                title: 'Changes to this policy',
                text: 'If we change this policy, we will update this page and the date at the top.',
            },
            {
                title: 'Contact and grievance officer',
                text: 'Chitranshi Bendale, Founder, Rentanora. Email: chitranshibendale@rentanora.com',
            },
        ],
    },
    backendStatus: {
        checking: 'Checking backend connection…',
        connected: 'Backend connected successfully.',
        unavailable: 'Backend unavailable. Check that Spring Boot is running.',
    },
    listingDetails: {
        backToCategory: 'Back to Clothing & Accessories',
        loading: 'Loading item…',
        notFoundTitle: 'This item isn’t available',
        notFoundDescription: 'It may have been rented, sold or taken down by its owner.',
        loadFailed: 'We couldn’t load this item right now. Please try again in a moment.',
        browseMore: 'Browse more items',
        forRent: 'For rent',
        forSale: 'For sale',
        byBrand: brand => `by ${brand}`,
        rentalPeriod: `for ${RENTAL_PERIOD}`,
        securityDeposit: 'Security deposit (fully refundable)',
        rentNow: 'Rent now',
        trial: {
            button: 'Request a Trial',
            whatsappMessage: ({ title, link }) => [
                'Hi Rentanora, I would like to request a trial for this outfit.',
                '',
                `Item: ${title}`,
                `Link: ${link}`,
            ].join('\n'),
        },
        buyNow: 'Buy now',
        itemDetails: 'Item details',
        collection: 'Collection',
        outfitCategory: 'Outfit category',
        outfitType: 'Outfit type',
        size: 'Size',
        photoAlt: (title, index) => `${title}, photo ${index}`,
        showPhoto: index => `Show photo ${index}`,
        categories: {
            CLOTHING: 'Clothing',
        },
    },
    checkout: {
        title: 'Checkout',
        back: 'Back to item',
        summary: 'Order summary',
        rental: 'Rental',
        purchase: 'Purchase',
        rentalPrice: `Rent (${RENTAL_PERIOD})`,
        salePrice: 'Price',
        securityDeposit: 'Security deposit (fully refundable)',
        contactTitle: 'Place your order with the owner',
        contactDescription:
            'To place your order, contact the owner on WhatsApp. They’ll confirm availability, dates and how to pay.',
        contactOwner: 'Contact owner on WhatsApp',
        loading: 'Loading your order…',
        whatsappMessage: ({ title, isRent, price, deposit, link }) => [
            'Hi Rentanora, I would like to place an order.',
            '',
            `Item: ${title}`,
            `Type: ${isRent ? 'Rent' : 'Buy'}`,
            `Price: ${price}${isRent ? ` for ${RENTAL_PERIOD}` : ''}`,
            ...(deposit ? [`Security deposit (fully refundable): ${deposit}`] : []),
            `Link: ${link}`,
        ].join('\n'),
    },
    browse: {
        loading: 'Loading listings…',
        loadFailed: 'We couldn’t load listings right now. Please try again in a moment.',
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
    signUp: {
        eyebrow: 'JOIN RENTANORA',
        headline: 'Rent what you need. Share what you own.',
        description:
            'Join Rentanora to explore affordable rentals and connect with item owners.',

        title: 'Create your account',

        phoneLabel: 'Phone number',
        phonePlaceholder: 'Enter your phone number',
        phoneHint:
            'Select your country code, then enter your number without the country code.',

        firstNameLabel: 'First name',
        firstNamePlaceholder: 'First name',

        lastNameLabel: 'Last name',
        lastNamePlaceholder: 'Last name',

        middleNameLabel: 'Middle name',
        middleNamePlaceholder: 'Optional',

        countryLabel: 'Country',
        countryPlaceholder: 'Select your country',
        phoneCountryCodeLabel: 'Country calling code',

        stateLabel: 'State',
        statePlaceholder: 'Select your state',
        stateCountryHint: 'Select your country first',
        stateManualPlaceholder: 'Enter your state or region',

        pincodeLabel: 'Pincode / postal code',
        pincodePlaceholder: 'Enter your postal code',
        phoneInvalid: 'Enter a valid mobile number for the selected country code.',
        pincodeInvalid:
            'Enter a valid pincode or postal code for the selected country.',

        emailLabel: 'Email address',
        emailPlaceholder: 'Enter your email address',
        usernameNote: 'Your email address will be your username.',

        cityLabel: 'City',
        cityPlaceholder: 'Select your city',
        cityStateHint: 'Select your state first',
        cityManualPlaceholder: 'Enter your city',
        cityOtherOption: 'My city is not listed',

        passwordLabel: 'Password',
        passwordPlaceholder: 'Create a password',
        showPassword: 'Show password',
        hidePassword: 'Hide password',

        submit: 'Create account',
        submitting: 'Creating your account…',

        alreadyHaveAccount: 'Already have an account?',
        signIn: 'Sign in',

        signupFailed:
            'We couldn’t create your account. Please try again.',
        accountCreatedSignIn:
            'Your account has been created. Please sign in.',
    },
    contactVerification: {
        emailTitle: 'Verify your email address',
        phoneTitle: 'Verify your phone number',
        verifyContact: 'Verify',
        verified: 'Verified',
        closeDialog: 'Close verification dialog',
        requiredBeforeCreate:
            'Verify your email address to create your account.',

        emailDescription:
            'Verify your email so you can receive account updates.',
        phoneDescription:
            'Verify your phone number so we can confirm it belongs to you.',

        sendCode: 'Send code',
        sendingCode: 'Sending…',

        codeLabel: 'Verification code',
        codePlaceholder: 'Enter your code',

        codeSent: destination =>
            `We’ve sent a verification code to ${destination}.`,

        verifyCode: 'Verify code',
        verifyingCode: 'Verifying…',

        resendCode: 'Resend code',
        resendCountdown: seconds =>
            `Resend in ${seconds}s`,

        emailVerified: 'Email address verified',
        phoneVerified: 'Phone number verified',

        invalidCode: 'Check your verification code and try again.',
        sendError: 'We couldn’t send the code. Please try again.',
        verifyError:
            'We couldn’t verify the code. Please try again.',
        unavailable:
            'Verification is currently unavailable. Please try again later.',
        sessionExpired:
            'Your verification session expired. Please verify your email address and phone number again.',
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
    forgotPassword: {
        title: 'Reset your password',
        emailSubtitle:
            'Enter the email address you use for Rentanora and we’ll send you a 6-digit code.',
        emailLabel: 'Email address',
        emailPlaceholder: 'Enter your email address',
        sendCode: 'Send code',
        sendingCode: 'Sending…',
        codeSubtitle: email =>
            `We’ve sent a 6-digit code to ${email}. It expires in 10 minutes.`,
        codeLabel: 'Verification code',
        codePlaceholder: 'Enter the 6-digit code',
        verifyCode: 'Verify code',
        verifyingCode: 'Verifying…',
        resendCode: 'Resend code',
        resendCountdown: seconds => `Resend in ${seconds}s`,
        changeEmail: 'Use a different email',
        passwordSubtitle: 'Choose a new password for your account.',
        newPasswordLabel: 'New password',
        newPasswordPlaceholder: 'Create a new password',
        confirmPasswordLabel: 'Confirm new password',
        confirmPasswordPlaceholder: 'Re-enter your new password',
        passwordRules:
            'At least 8 characters, with uppercase and lowercase letters, a number and a symbol.',
        passwordsDontMatch: 'The passwords don’t match.',
        showPassword: 'Show password',
        hidePassword: 'Hide password',
        submit: 'Reset password',
        submitting: 'Resetting…',
        backToSignIn: 'Back to Sign In',
        sendError: 'We couldn’t send the code. Please try again.',
        verifyError: 'We couldn’t verify the code. Please try again.',
        resetError: 'We couldn’t reset your password. Please try again.',
        sessionExpired: 'Your reset session expired. Please start again.',
        success: 'Your password has been reset. Please sign in with your new password.',
    },
    listItem: {
        comingSoon: 'Coming soon',
        heroTitleLine1: 'List Your Item on',
        heroTitleLine2: 'Rentanora',
        heroDescriptionRent:
            'Rent out your unused items or sell them permanently. From fashion to furniture and everything in between.',
        heroDescriptionSell:
            'Sell brand-new items to the right buyers. From fashion to furniture and everything in between.',
        pageTitle: 'List Your Item',
        back: 'Go back',
        rentOut: 'Rent Out',
        sell: 'Sell',

        categoryQuestionRent: 'What are you renting out?',
        categoryQuestionSell: 'What are you selling?',

        itemDetails: 'Item Details',
        itemTitle: 'Item Title',
        itemTitlePlaceholder: 'e.g., Embellished Gown, Designer Lehenga, etc.',
        collection: 'Collection',
        collectionPlaceholder: 'Select Collection',
        outfitCategory: 'Outfit Category',
        outfitCategoryPlaceholder: 'Select Outfit Category',
        outfitType: 'Outfit Type',
        outfitTypePlaceholder: 'Select Outfit Type',
        size: 'Size',
        sizePlaceholder: 'Select Size',
        customSize: 'Custom size',
        customSizePlaceholder: 'e.g., Bust 34, Waist 28, Length 58 in',

        usageCondition: 'Usage & Condition',
        purchasedAgo: 'When did you buy it?',
        purchasedAgoPlaceholder: 'Select Duration',
        timesWorn: 'Times worn',
        timesWornPlaceholder: 'Select Option',
        condition: 'Outfit Condition',
        conditionPlaceholder: 'Select Condition',
        conditionHelp:
            'New (unused): never worn, tags on. Like new: worn once or twice, no signs of use. Very good: light signs of use. Good: visible wear, fully usable.',

        pricingBrand: 'Pricing & Brand',
        originalPrice: 'Original Price (INR)',
        originalPricePlaceholder: 'e.g., 80,000',
        salePrice: 'Selling Price (INR)',
        salePricePlaceholder: 'e.g., 25,000',
        brand: 'Designer or Brand (Optional)',
        brandPlaceholder: 'e.g., Sabyasachi, Manish Malhotra, etc.',

        photos: 'Photos',
        photosDescription: count =>
            `Upload up to ${count} photos of your item. Include front, back, details, and any special work.`,
        uploadPhotos: 'Upload Photos',
        preparingPhoto: 'Optimizing…',
        removePhoto: index => `Remove photo ${index}`,
        photoAlt: index => `Photo ${index} of your item`,
        photoGuidelines: 'Photo Guidelines',
        photoGuidelineItems: [
            'Upload clear, well-lit photos',
            'Show front, back and details',
        ],
        photoLimitReached: count => `You can upload up to ${count} photos.`,
        photoTypeError: 'Choose a JPG, PNG or WebP image.',
        photoProcessError:
            'We couldn’t read one of your photos. Try a different image.',

        expandSection: section => `Expand ${section}`,
        collapseSection: section => `Collapse ${section}`,

        submitRent: 'List Item for Rent',
        submitSell: 'List Item for Sale',
        fixErrors: 'Fill in the highlighted fields to continue.',
        fieldRequired: 'This field is required.',
        addPhoto: 'Add at least one photo of your item.',
        invalidPrice: 'Enter a price greater than zero.',
        draftRestored:
            'Welcome! Your listing details are still here. Review them and submit to continue.',
        uploadingPhotos: 'Uploading your photos…',
        savingListing: 'Saving your listing…',
        submitting: 'Submitting…',
        listingSubmitted:
            'Your listing has been submitted! We’ll review it and let you know once it’s live.',
        viewMyListings: 'View my listings',
        listingFailed:
            'We couldn’t submit your listing. Please check your connection and try again.',
    },
    influencerProgram: {
        badge: 'Rentanora Creator Club',
        title: 'Create reels. Grow your reach. Earn with Rentanora.',
        description:
            'Join the Rentanora Influencer Program and partner with us on reels, shoots and brand ' +
            'collaborations. Style standout outfits and home finds, and turn your content into income.',
        joinButton: 'Join the Rentanora Club',
        perksButton: 'See what you get',
        imageAlt: 'Embellished blush gown styled for a Rentanora shoot',
        perksTitle: 'Why creators partner with Rentanora',
        perks: [
            {
                icon: 'coins',
                title: 'Monetize your content',
                description:
                    'Get paid for reels, shoots and brand collaborations that fit your style and audience.',
            },
            {
                icon: 'megaphone',
                title: 'Exposure for your profile',
                description:
                    'Get featured on Rentanora’s Instagram, YouTube and website, and reach new followers ' +
                    'who love fashion and smart living.',
            },
            {
                icon: 'trendingUp',
                title: 'Grow with a new brand',
                description:
                    'Join early, build a long-term partnership and grow with Rentanora as we expand to ' +
                    'new cities and categories.',
            },
            {
                icon: 'sparkles',
                title: 'Style standout pieces',
                description:
                    'Shoot with outfits and finds from the Rentanora collection, from bridal gowns to ' +
                    'festive wear, without buying them.',
            },
        ],
        stepsTitle: 'How to join',
        steps: [
            {
                icon: 'chat',
                title: 'Message us on WhatsApp',
                description: 'Tap “Join the Rentanora Club” and say hello.',
            },
            {
                icon: 'users',
                title: 'Share your profile',
                description: 'Tell us your Instagram or YouTube handle, your niche and your city.',
            },
            {
                icon: 'calendar',
                title: 'Plan the collaboration',
                description: 'Together we agree on the content, the pieces you’ll shoot and what you earn.',
            },
            {
                icon: 'video',
                title: 'Shoot, post and earn',
                description: 'Create your reels, tag Rentanora and get rewarded.',
            },
        ],
        audienceTitle: 'Who can join',
        audienceDescription:
            'Everyone. The Rentanora Influencer Program is open to all creators, whatever your ' +
            'niche, platform or follower count.',
        termsNote: 'Collaboration details and payouts are agreed with each creator.',
        ctaTitle: 'Ready to create with Rentanora?',
        ctaDescription: 'Message us on WhatsApp and we’ll get back to you about your first collaboration.',
        whatsappMessage:
            'Hi Rentanora! I’m a content creator and I’m interested in the Rentanora Influencer ' +
            'Program, including reels and brand collaborations.\n\n' +
            'Name:\nInstagram / YouTube handle:\nFollowers:\nCity:\nNiche (fashion, lifestyle, home…):',
    },
};

export default userDisplayStrings;