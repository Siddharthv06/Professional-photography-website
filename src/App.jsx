import Hero from "./comp/hero";
import Navbar from "./comp/navbar";
import CircularGallery from "./comp/CircularGallery";
import CardSwap, {Card} from './comp/CardSwap'
// import Contact from './comp/contact';
import Wedding from './comp/wedding';
import Prewed from './comp/prewed';
import Photoshoot from './comp/Photoshoot';
import BabyShower from './comp/BabyShower';





import "./App.css";
import About from './comp/about';

// Helper: scroll a section into view inside .scroll-container
const scrollToSection = (id) => (e) => {
  e.preventDefault();
  const target = document.getElementById(id);
  const container = document.querySelector('.scroll-container');
  if (target && container) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

function App() {
  return (
    <>
      <Navbar />
      <div className="scroll-container">
        <div id="hero" className="snap-section hero-section">
          <Hero />
        </div>
        <div id="circularGallery" className="snap-section gallery-section">
          <CircularGallery
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.01}
          />
        </div>
        
        <div id="cardSwapSection" className="snap-section card-swap-section">
          <div className="card-swap-header">
            Services we provide,
          </div>
          <CardSwap
            cardDistance={60}
            verticalDistance={70}
            delay={100}
            pauseOnHover={false}
          >
            <Card>
              <a href="#Photoshoot" onClick={scrollToSection('Photoshoot')}>
              <h3>Photoshoot</h3>
              <p><img src={'/photoshoot.jpg'} alt="" style={{width:'100%',height:'100%',scale:1}}/></p>
              </a>
            </Card>
            <Card>
              <a href="#prewed" onClick={scrollToSection('prewed')}>
              <h3>Pre-wedding</h3>
              <p><img src={'https://picsum.photos/seed/prewed/600/400'} alt="Pre-wedding" style={{width:'100%',height:'100%',scale:1}}/></p>
              </a>
            </Card>
            <Card>
              <a href="#BabyShower" onClick={scrollToSection('BabyShower')}>
              <h3>Baby-Shower</h3>
              <p><img src={'/baby.jpg'} alt="" style={{width:'100%',height:'100%',scale:1}}/></p>
              </a>
            </Card>
            <Card>
              <a href="#wedding" onClick={scrollToSection('wedding')}>
              <h3>Wedding</h3>
              <p><img src={'/wedding.jpg'} alt="wedding" style={{width:'100%',height:'100%',scale:1}}/></p>
              </a>
            </Card>
          </CardSwap>
        </div>
        <div id="Titlecard" className="snap-section about-section">
          <About />
        </div>
        {/* Contact section removed */}
        <div id="wedding" className="snap-section wedding-section">
          <Wedding />
        </div>
        <div id="prewed" className="snap-section pre-wedding-section">
          <Prewed/>
        </div>
        <div id="Photoshoot" className="snap-section Photoshoot-section">
          <Photoshoot/>
        </div>
        <div id="BabyShower" className="snap-section BabyShower-section">
          <BabyShower/>
        </div>
      </div>
    </>
  );
}

export default App;
