import { useEffect } from 'react';
import {
    Link,
    Navigate,
    Route,
    Routes,
    useLocation,
} from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Seo from './components/Seo.jsx';

import Home from './pages/Home.jsx';
import Browse from './pages/Browse.jsx';
import About from './pages/About.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Earn from './pages/Earn.jsx';
import InfluencerProgram from './pages/InfluencerProgram.jsx';
import Shop from './pages/Shop.jsx';
import AuthCallback from './pages/AuthCallback.jsx';
import PrivacyPolicy from './pages/PrivacyPolicy.jsx';

import urls from './constants/urls.js';
import { marketplaceText } from './constants/marketplaceConstants.js';
import Help from "./pages/Help.jsx";
import ListItem from './pages/ListItem.jsx';
import MyListings from './pages/MyListings.jsx';
import ListingDetails from './pages/ListingDetails.jsx';
import Checkout from './pages/Checkout.jsx';

function RouteScroll() {
    const { pathname, search, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const section = document.getElementById(hash.slice(1));

            if (section) {
                section.scrollIntoView({
                    block: 'start',
                    behavior: 'instant',
                });

                return;
            }
        }

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant',
        });
    }, [pathname, search, hash]);

    return null;
}

function NotFound() {
    return (
        <section className="mx-auto max-w-3xl px-6 py-20 text-center">
            <h1 className="text-4xl text-[#570b24]">
                {marketplaceText.notFoundTitle}
            </h1>

            <p className="font-sans leading-relaxed">
                {marketplaceText.notFoundDescription}
            </p>

            <Link
                to={urls.home}
                className="
                    mt-5 inline-flex rounded-xl bg-[#570b24]
                    px-6 py-3 font-sans text-white no-underline
                "
            >
                {marketplaceText.goHome}
            </Link>
        </section>
    );
}

export default function App() {
    return (
        <>
            <Seo />
            <RouteScroll />
            <Header />

            <main>
                <Routes>
                    <Route
                        path={urls.home}
                        element={<Home />}
                    />

                    <Route
                        path={urls.browse}
                        element={<Browse />}
                    />

                    <Route
                        path={urls.shop}
                        element={<Shop />}
                    />

                    <Route
                        path={urls.authCallback}
                        element={<AuthCallback />}
                    />

                    <Route
                        path={urls.privacy}
                        element={<PrivacyPolicy />}
                    />

                    <Route
                        path={urls.about}
                        element={<About />}
                    />

                    <Route
                        path={urls.earn}
                        element={<Earn />}
                    />

                    <Route
                        path={urls.influencerProgram}
                        element={<InfluencerProgram />}
                    />


                    <Route
                        path={urls.listItem}
                        element={<ListItem />}
                    />

                    <Route
                        path={urls.myListings}
                        element={<MyListings />}
                    />

                    <Route
                        path={urls.listingDetails}
                        element={<ListingDetails />}
                    />

                    <Route
                        path={urls.checkout}
                        element={<Checkout />}
                    />

                    <Route
                        path={urls.signIn}
                        element={<AuthPage />}
                    />

                    <Route
                        path={urls.signUp}
                        element={
                            <Navigate
                                to={urls.signIn}
                                replace
                                state={{ authMode: 'signup' }}
                            />
                        }
                    />

                    <Route
                        path={urls.howItWorks}
                        element={<HowItWorks />}
                    />

                    <Route
                        path={urls.help}
                        element={<Help />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />
                </Routes>
            </main>

            <Footer />
        </>
    );
}