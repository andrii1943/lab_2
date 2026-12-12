import { useEffect, useState } from 'react';

// Номер варіанта (порядковий номер у журналі групи)
const VARIANT = 16;

function Reviews() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadComments() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`
        );
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        if (!ignore) {
          setComments(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadComments();

    // Очищення: ігноруємо відповідь, якщо компонент демонтовано
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section id="reviews" className="rounded-xl bg-white p-6 shadow-lg md:col-span-3 dark:bg-slate-800">
      <h2 className="mb-3 border-b-2 border-brand-600 pb-1 text-2xl font-bold text-brand-700 dark:text-sky-300">
        Відгуки попередніх роботодавців
      </h2>

      {loading && <p>Завантаження відгуків…</p>}
      {error && <p className="text-red-600">Не вдалося завантажити відгуки: {error}</p>}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="rounded-lg border-2 border-slate-200 p-4 transition duration-200 hover:scale-105 hover:border-brand-600 hover:shadow-md dark:border-slate-600"
          >
            <h3 className="font-semibold capitalize text-slate-900 dark:text-white">{comment.name}</h3>
            <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">{comment.email}</p>
            <p className="text-sm">{comment.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Reviews;
