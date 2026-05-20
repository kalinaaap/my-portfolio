import React from 'react';

const Contact: React.FC = () => {
  const contacts = [
    { label: 'EMAIL',    value: 'kalina.petkovska01@gmail.com', href: 'mailto:kalina.petkovska01@gmail.com' },
    { label: 'LINKEDIN', value: 'linkedin.com/in/kalina-p',     href: 'https://www.linkedin.com/in/kalina-p-4354b9270/' },
    { label: 'GITHUB',   value: 'github.com/kalinaaap',         href: 'https://github.com/kalinaaap' },
  ];

  return (
    <div className="page-container">
      <h1 style={{ color: 'var(--text-yellow)' }}>CONTACT.exe</h1>
      <p className="prompt-prefix" style={{ marginBottom: '30px' }}>
        Establishing connection channels...
      </p>

      {contacts.map(c => (
        <a href={c.href} target="_blank" rel="noreferrer" key={c.label} style={{ textDecoration: 'none' }}>
          <div className="pixel-box" style={{ marginBottom: '15px' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '10px', marginBottom: '5px' }}>// {c.label}</p>
            <p className="prompt-prefix" style={{ color: 'var(--text-yellow)' }}>{c.value}</p>
          </div>
        </a>
      ))}

      <br/>
      <p style={{ color: 'var(--text-muted)', fontSize: '10px' }}>
        // Response time: usually within 24 hours<span className="blink">_</span>
      </p>
    </div>
  );
};

export default Contact;