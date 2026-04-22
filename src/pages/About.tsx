import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  const options = [
    { path: '/about/hello-world', label: '> HELLO_WORLD.exe', desc: 'Run introduction sequence' },
    { path: '/about/skills',      label: '> SKILLS.sys',      desc: 'View installed packages' },
    { path: '/about/experience',  label: '> EXPERIENCE.log',  desc: 'Read work history file' },
  ];

  return (
    <div className="page-container">
      <h1>C:\PORTFOLIO\ABOUT&gt;<span className="blink">_</span></h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '30px' }}>
        // Select a file to execute:
      </p>

      {options.map(opt => (
        <Link to={opt.path} key={opt.path} style={{ textDecoration: 'none' }}>
          <div className="pixel-box" style={{ marginBottom: '15px', cursor: 'pointer' }}>
            <p style={{ color: 'var(--text-yellow)', marginBottom: '5px' }}>{opt.label}</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '10px', margin: 0 }}>// {opt.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default About;