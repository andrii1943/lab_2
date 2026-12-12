import ExperienceItem from './ExperienceItem';

const jobs = [
  {
    title: 'Стажер веброзробник — Назва компанії',
    period: '2025 — теперішній час',
    tasks: [
      'Верстка сторінок за макетами з використанням HTML.',
      "Участь у код-рев'ю та робота з Git.",
      'Допомога у підтримці наявних вебсервісів.',
    ],
  },
  {
    title: 'Навчальний проєкт — Вебсайт для студентської організації',
    period: '2024 — 2025',
    tasks: [
      'Розробка структури сайту та сторінок.',
      'Командна робота з використанням GitHub.',
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="rounded-xl bg-white p-6 shadow-lg md:col-span-2 md:row-span-2 dark:bg-slate-800"
    >
      <h2 className="mb-3 border-b-2 border-brand-600 pb-1 text-2xl font-bold text-brand-700 dark:text-sky-300">
        Досвід роботи
      </h2>
      {jobs.map((job) => (
        <ExperienceItem
          key={job.title}
          title={job.title}
          period={job.period}
          tasks={job.tasks}
        />
      ))}
    </section>
  );
}

export default Experience;
