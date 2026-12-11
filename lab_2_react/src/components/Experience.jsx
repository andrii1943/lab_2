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
    <section id="experience">
      <h2>Досвід роботи</h2>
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
