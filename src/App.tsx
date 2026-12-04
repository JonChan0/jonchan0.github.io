import Header from './components/Header';
import Hero from './components/Hero';
import Posters from './components/Posters';
import Contact from './components/Contact';
import History from './components/History';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Posters />
        <Contact />
        <History />
      </main>
      <Footer />
    </div>
  );
}

export default App;
