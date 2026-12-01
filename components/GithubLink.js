const REPO_URL = 'https://github.com/ConnorY-MSU/nextjs_hw';

export default function GithubLink() {
  return (
    <p style={{ maxWidth: '40rem' }}>
      For my final project I am interested in building a live data dashboard:
      a web page that pulls data from a public API and presents it as searchable,
      filterable tables and charts. I would like my project to showcase how React
      state and NextJS handle fetching and updating data, with a clean, responsive
      interface that stays usable as the data changes. It builds on the store
      page from this assignment. The code for this assignment is on{' '}
      <a href={REPO_URL}>GitHub</a>.
    </p>
  );
}
