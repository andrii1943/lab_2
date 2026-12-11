import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 font-sans text-slate-800">
      <Header name="Андрій" position="Junior веброзробник" />
      <main className="mx-auto grid w-full max-w-5xl flex-1 gap-6 p-6 md:grid-cols-3">
        <About />
        <Experience />
        <Education />
        <Skills />
      </main>
      <Footer email="anndriijmatvijcuk@gmail.com" github="github.com/andrii1943" />
    </div>
  );
}

export default App;
