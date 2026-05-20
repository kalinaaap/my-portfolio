import React, { useEffect, useState } from 'react';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  topics: string[];
}

const Projects: React.FC = () => {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const GITHUB_USERNAME = 'kalinaaap'; 

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`)
      .then(res => res.json())
      .then(data => {
        setRepos(data.filter((r: Repo) => !r.name.includes('.github')));
        setLoading(false);
      })
      .catch(() => {
        setError('ERROR: Could not connect to GitHub API');
        setLoading(false);
      });
  }, []);

  return (
    <div className="page-container">
      <h1 style={{ color: 'var(--text-yellow)' }}>C:\PROJECTS&gt;<span className="blink">_</span></h1>
      <p className="prompt-prefix" style={{ marginBottom: '30px' }}>
        Fetching repositories from github.com/{GITHUB_USERNAME}...
      </p>

      {loading && <p style={{ color: 'var(--text-yellow)' }}>Loading repos<span className="blink">...</span></p>}
      {error   && <p style={{ color: 'var(--text-yellow)' }}>{error}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {repos.map(repo => (
          <a href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id} style={{ textDecoration: 'none' }}>
            <div className="pixel-box" style={{ height: '100%' }}>
              <p style={{ color: 'var(--text-yellow)', marginBottom: '8px', wordBreak: 'break-all' }}>
                &gt; {repo.name}
              </p>
              <p style={{ color: 'var(--text-dim)', fontSize: '10px', marginBottom: '12px', minHeight: '40px' }}>
                {repo.description || '// No description provided'}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '9px' }}>
                {repo.language && (
                  <span style={{ color: 'var(--text-accent)', marginRight: '10px' }}>
                    [{repo.language}]
                  </span>
                )}
                ★ {repo.stargazers_count}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Projects;