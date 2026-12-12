function ExperienceItem({ title, period, tasks }) {
  return (
    <article className="mb-4 rounded-lg border-2 border-slate-200 p-4 transition duration-200 last:mb-0 hover:scale-105 hover:border-brand-600 hover:shadow-md dark:border-slate-600">
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mb-2 text-sm italic text-slate-500 dark:text-slate-400">{period}</p>
      <ul className="list-disc space-y-1 pl-5">
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </article>
  );
}

export default ExperienceItem;
