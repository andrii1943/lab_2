function Header({ name, position, theme, onToggleTheme }) {
  const links = [
    { href: '#about', label: 'Про мене' },
    { href: '#experience', label: 'Досвід роботи' },
    { href: '#education', label: 'Освіта' },
    { href: '#skills', label: 'Навички' },
    { href: '#reviews', label: 'Відгуки' },
    { href: '#contacts', label: 'Контакти' },
  ];

  const linkClass =
    'block rounded-full border-2 border-white px-4 py-2 transition hover:bg-white hover:text-brand-600 focus:bg-white focus:text-brand-600 focus:outline-none';

  return (
    <header className="flex flex-col items-center bg-linear-to-br from-brand-600 to-sky-500 px-6 py-10 text-white shadow-md">
      <h1 className="mb-2 font-display text-4xl font-bold tracking-wide">{name}</h1>
      <p className="text-xl opacity-90">{position}</p>
      <span className="mt-3 rounded-full border border-green-800 bg-green-100 px-3 py-0.5 text-sm text-green-800">
        Відкритий до пропозицій
      </span>
      <nav className="mt-6">
        <ul className="flex flex-wrap justify-center gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={onToggleTheme} className={`${linkClass} cursor-pointer`}>
              {theme === 'dark' ? '☀️ Світла тема' : '🌙 Темна тема'}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
