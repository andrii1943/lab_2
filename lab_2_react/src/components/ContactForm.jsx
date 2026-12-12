import { useEffect, useState } from 'react';

// Замініть на ваш endpoint із Formspree
const FORM_ENDPOINT = 'https://formspree.io/f/mjyryqbq';
// Показати вікно через 1 хвилину
const MODAL_DELAY = 60000;

const inputClass =
  'w-full rounded-lg border-2 border-slate-300 bg-white p-2 text-slate-800 focus:border-brand-600 focus:outline-none dark:border-slate-500 dark:bg-slate-700 dark:text-slate-100';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  useEffect(() => {
    // Якщо користувач уже закрив вікно під час сесії — не показуємо знову
    if (sessionStorage.getItem('contactClosed')) {
      return;
    }
    const timer = setTimeout(() => setIsOpen(true), MODAL_DELAY);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('contactClosed', '1');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={handleClose}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="relative max-h-full w-full max-w-md overflow-y-auto rounded-xl bg-white p-6 text-slate-800 shadow-2xl dark:bg-slate-800 dark:text-slate-100"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="contact-title" className="mb-4 text-2xl font-bold text-brand-700 dark:text-sky-300">
              Зворотний зв'язок
            </h2>

            <form action={FORM_ENDPOINT} method="POST" onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="name" className="mb-1 block font-semibold">Ім'я</label>
                <input id="name" name="name" type="text" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block font-semibold">Email</label>
                <input id="email" name="email" type="email" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block font-semibold">Номер телефону</label>
                <input id="phone" name="phone" type="tel" required className={inputClass} />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block font-semibold">Повідомлення</label>
                <textarea id="message" name="message" rows="4" required className={inputClass} />
              </div>

              {status === 'success' && (
                <p className="rounded-lg bg-green-100 p-2 text-green-800">Дякуємо! Повідомлення надіслано.</p>
              )}
              {status === 'error' && (
                <p className="rounded-lg bg-red-100 p-2 text-red-800">Помилка надсилання. Спробуйте ще раз.</p>
              )}

              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex-1 rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white transition hover:bg-brand-700 disabled:opacity-50"
                >
                  {status === 'sending' ? 'Надсилання…' : 'Надіслати'}
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-lg border-2 border-slate-300 px-4 py-2 font-semibold transition hover:bg-slate-100 dark:border-slate-500 dark:hover:bg-slate-700"
                >
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;
