import { Route, Routes } from 'react-router-dom';

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ClothingGrid from './components/ClothingGrid.jsx';
import Footer from './components/Footer.jsx';
import Seo from './components/Seo.jsx';

import About from './pages/About.jsx';
import SignIn from './pages/SignIn.jsx';
import HowItWorks from './pages/HowItWorks.jsx';

import clothes from './data/Clothes.js';
import urls from './constants/urls.js';

export default function App() {
    return (
        <>
            <Seo />
            <Header />

            <main>
                <Routes>
                    <Route
                        path={urls.home}
                        element={
                            <>
                                <Hero />
                                <ClothingGrid clothes={clothes} />
                            </>
                        }
                    />

                    <Route path={urls.about} element={<About />} />
                    <Route path={urls.signIn} element={<SignIn />} />
                    <Route path={urls.howItWorks} element={<HowItWorks />} />
                </Routes>
            </main>

            <Footer />
        </>
    );
}