import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './header/header';
import Hero from './hero/hero';
import Skills from './skills/skills';
import MasonryGrid from './MasonryGrid/MasonryGrid';
import '@fontsource/poppins';
import '@fontsource/work-sans/400.css';
import About from './pages/about/About';
import Contact from './pages/contact/contact';
import Project from './pages/project/project';
import Timeline from './pages/timeline/timeline';
import Footer from './footer/footer';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />

        {/* Routes section */}
        <Routes>
          {/* Default homepage */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <MasonryGrid />
                <Skills />
              </>
            }
          />

          {/* About page */}
          <Route path="/about" element={ <> <About />  <Timeline /> </> } />
          
          {/* project page */}
          <Route path="/project" element={ <> <Project />   <MasonryGrid />  </> } />

          {/* project page */}
          <Route path="/contact" element={ <> <Contact />   </> } />
          
        </Routes>
      </div>
       <Footer />
    </Router>
  );
}

export default App;
