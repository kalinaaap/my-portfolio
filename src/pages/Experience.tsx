import React from 'react';
import { Link } from 'react-router-dom';

interface Job {
  company: string;
  role: string;
  period: string;
  desc: string[];
}

const jobs: Job[] = [
  {
    company: 'KOMIT',
    role: 'Software Developer Intern',
    period: 'May 2024-Oct 2024',
    desc: [
      'Developed RESTful APIs with Spring Framework and dynamic, component-driven UIs using Angular',
      'Implemented robust testing practices, including unit and integration tests',
      'Collaborated in an Agile, cross-functional environment using Git for version control, code reviews',
    ],
  },
  {
    company: 'Komercijalna Bank',
    role: 'Full-Stack Intern',
    period: 'Oct 2024-Jan 2025',
    desc: [
      'Developed a full-stack internal ASP.NET MVC application for the HR department to create, distribute, and manage employee surveys and tests, utilizing Entity Framework, SQL Server, and Razor views.',
      'Implemented role-based authentication and access control for HR, Admin, and Employee users, ensuring secure and tailored system access',
      'Optimized internal communication and feedback workflows by designing efficient database schemas and data interactions through Entity Framework and LINQ, enhancing overall HR operations.',
    ],
  },
  {
    company: 'Indium Play',
    role: 'Quality Assurance Tester',
    period: 'May 2025-Present',
    desc: [
      'Collaborate with the development team to test video games, identifying bugs, performance issues, and gameplay inconsistencies, while managing defect tracking and task prioritization using Jira and Trello',
      'Design and execute detailed test cases based on game requirements, performing both functional and exploratory testing across multiple platforms to ensure quality, compatibility, and performance.',
    ],
  },
];

const Experience: React.FC = () => {
  return (
    <div className="page-container">
      <h1 style={{ color: 'var(--text-yellow)' }}>EXPERIENCE.log</h1>
      <p className="prompt-prefix" style={{ marginBottom: '30px' }}>
        Reading work history...
      </p>

      {jobs.map((job, i) => (
        <div key={i} className="pixel-box" style={{ marginBottom: '20px' }}>
          <p style={{ color: 'var(--text-yellow)', marginBottom: '5px' }}>
            [{job.period}] {job.company}
          </p>
          <p style={{ color: 'var(--text-accent)', marginBottom: '10px', fontSize: '10px' }}>
            ROLE: {job.role}
          </p>
          {job.desc.map((d, j) => (
            <p key={j} className="prompt-prefix" style={{ fontSize: '10px', marginBottom: '5px' }}>
              {d}
            </p>
          ))}
        </div>
      ))}

      <Link to="/about" className="pixel-btn">[ BACK ]</Link>
    </div>
  );
};

export default Experience;