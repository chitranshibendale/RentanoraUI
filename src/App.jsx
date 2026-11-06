import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ClothingGrid from './components/ClothingGrid.jsx';
import clothes from './data/Clothes.js';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
      <>
        <Header />

        <main>
          <Hero />
          <ClothingGrid clothes={clothes} />
        </main>
        <Footer />
      </>
  );
}