import { useEffect, useState } from 'react';

function Footer({ email, github }) {
  const [info, setInfo] = useState({});

  // Зчитуємо дані про систему, зберігаємо в localStorage і зчитуємо назад
  useEffect(() => {
    localStorage.setItem('userAgent', navigator.userAgent);
    localStorage.setItem('platform', navigator.platform);
    localStorage.setItem('language', navigator.language);
    localStorage.setItem('screenSize', `${window.screen.width}x${window.screen.height}`);
    localStorage.setItem('timezone', Intl.DateTimeFormat().resolvedOptions().timeZone);

    const keys = ['userAgent', 'platform', 'language', 'screenSize', 'timezone'];
    const stored = {};
    keys.forEach((key) => {
      stored[key] = localStorage.getItem(key);
    });
    setInfo(stored);
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer id="contacts" className="bg-slate-900 px-6 py-8 text-center text-slate-200 dark:bg-slate-950">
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

      <h3 className="mt-6 mb-2 text-lg font-semibold text-white">
        Інформація про систему та браузер (localStorage)
      </h3>
      <div className="mx-auto max-w-4xl overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <tbody>
            {Object.entries(info).map(([key, value]) => (
              <tr key={key}>
                <th className="w-1/3 border border-slate-600 bg-slate-800 px-2 py-1 text-sky-300">
                  {key}
                </th>
                <td className="border border-slate-600 px-2 py-1 break-words">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-slate-400">&copy; {year} Андрій</p>
    </footer>
  );
}

export default Footer;
