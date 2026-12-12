import { useEffect, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ContactForm from './components/ContactForm';

const THEME_KEY = 'themeManual';

// Денна тема: 07:00–21:00, нічна — увесь інший час
function getAutoTheme() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState('light');

  // Автоматичний вибір теми при початковому завантаженні
  useEffect(() => {
    const manual = sessionStorage.getItem(THEME_KEY);
    setTheme(manual || getAutoTheme());
  }, []);

  // Застосування класу dark до <body> при зміні теми
  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Ручне перемикання
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    sessionStorage.setItem(THEME_KEY, next);
    setTheme(next);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 font-sans text-slate-800 transition-colors dark:bg-slate-900 dark:text-slate-100">
      <Header
        name="Ваше Ім'я"
        position="Junior веброзробник"
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="mx-auto grid w-full max-w-5xl flex-1 gap-6 p-6 md:grid-cols-3">
        <About />
        <Experience />
        <Education />
        <Skills />
        <Reviews />
      </main>
      <Footer email="name@example.com" github="github.com/your-username" />
      <ContactForm />
    </div>
  );
}

export default App;
