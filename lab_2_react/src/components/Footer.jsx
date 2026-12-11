function Footer({ email, github }) {
  const year = new Date().getFullYear();
  return (
    <footer id="contacts" className="bg-slate-900 px-6 py-8 text-center text-slate-200">
      <h2 className="mb-3 text-2xl font-bold tracking-wide text-white">Контакти</h2>
      <address className="not-italic">
        <p>
          Email:{' '}
          <a href={`mailto:${email}`} className="font-bold text-sky-300 hover:underline">
            {email}
          </a>
        </p>
        <p>
          GitHub:{' '}
          <a
            href={`https://${github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-300 hover:underline"
          >
            {github}
          </a>
        </p>
      </address>
      <p className="mt-4 text-sm text-slate-400">&copy; {year} Андрій</p>
    </footer>
  );
}

export default Footer;
