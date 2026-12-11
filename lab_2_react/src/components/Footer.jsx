function Footer({ email, github }) {
  const year = new Date().getFullYear();
  return (
    <footer id="contacts">
      <h2>Контакти</h2>
      <address>
        <p>Email: <a href={`mailto:${email}`}>{email}</a></p>
        <p>
          GitHub:{' '}
          <a href={`https://${github}`} target="_blank" rel="noopener noreferrer">
            {github}
          </a>
        </p>
      </address>
      <p><small>&copy; {year} Андрій </small></p>
    </footer>
  );
}

export default Footer;
