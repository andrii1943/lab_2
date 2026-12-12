const skills = [
  'HTML, CSS, JavaScript, Git',
  'React (початковий рівень)',
  'Основи інформаційної безпеки',
  'Англійська мова — рівень A1',
];

function Skills() {
  return (
    <section id="skills" className="rounded-xl bg-white p-6 shadow-lg dark:bg-slate-800">
      <h2 className="mb-3 border-b-2 border-brand-600 pb-1 text-2xl font-bold text-brand-700 dark:text-sky-300">
        Навички
      </h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full bg-brand-100 px-3 py-1 text-sm font-medium text-brand-700 transition hover:bg-brand-600 hover:text-white dark:bg-slate-700 dark:text-sky-200 dark:hover:bg-brand-600 dark:hover:text-white"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
