function Education() {
  return (
    <section id="education" className="rounded-xl bg-white p-6 shadow-lg">
      <h2 className="mb-3 border-b-2 border-brand-600 pb-1 text-2xl font-bold text-brand-700">
        Освіта
      </h2>
      <article className="rounded-lg border-2 border-slate-200 p-4 transition duration-200 hover:scale-105 hover:border-brand-600 hover:shadow-md">
        <h3 className="text-lg font-semibold text-slate-900">НУ 'Львівська Політехніка'</h3>
        <p>Бакалавр, спеціальність «Кібербезпека»</p>
        <p className="text-sm italic text-slate-500">2023 — теперішній час</p>
      </article>
    </section>
  );
}

export default Education;
