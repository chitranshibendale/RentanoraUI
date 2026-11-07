import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ClothingGrid from './components/ClothingGrid.jsx';
import Footer from './components/Footer.jsx';
import About from './pages/About.jsx';
import clothes from './data/Clothes.js';
import urls from './constants/urls.js';
import SignIn from './pages/SignIn.jsx';
import HowItWorks from './pages/HowItWorks.jsx';

export default function App() {
    const [path, setPath] = useState(window.location.hash);

    useEffect(() => {
        function handleNavigation() {
            setPath(window.location.hash);
            window.scrollTo(0, 0);
        }

        window.addEventListener('hashchange', handleNavigation);

        return () => {
            window.removeEventListener('hashchange', handleNavigation);
        };
    }, []);

    return (
        <>
            <Header />

            <main>
                {path === urls.about ? (
                    <About />
                ) : path === urls.howItWorks ? (
                    <HowItWorks />
                ) : path === urls.signIn ? (
                    <SignIn />
                ) : (
                    <>
                        <Hero />
                        <ClothingGrid clothes={clothes} />
                    </>
                )}
            </main>

            <Footer />
        </>
    );
}