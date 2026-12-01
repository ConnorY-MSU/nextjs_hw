const REPO_URL = 'https://github.com/ConnorY-MSU/nextjs_hw';

export default function GithubLink() {
  return (
    <p style={{ maxWidth: '40rem' }}>
      For my final project I am interested in web application security,
      specifically how sites handle user login and sessions safely. I would like
      my project to showcase this with a small app that has sign-up, login and
      protected pages, and demonstrates protections such as password hashing and
      input validation. The code for this assignment is on{' '}
      <a href={REPO_URL}>GitHub</a>.
    </p>
  );
}
