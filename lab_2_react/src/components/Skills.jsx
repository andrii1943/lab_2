const skills = [
  'HTML, Git',
  'React (початковий рівень)',
  'Основи інформаційної безпеки',
  'Англійська мова — рівень А1',
];

function Skills() {
  return (
    <section id="skills">
      <h2>Навички</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
