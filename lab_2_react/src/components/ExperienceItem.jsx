function ExperienceItem({ title, period, tasks }) {
  return (
    <article>
      <h3>{title}</h3>
      <p><em>{period}</em></p>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </article>
  );
}

export default ExperienceItem;
