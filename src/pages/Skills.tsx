import React from 'react';
import { Link } from 'react-router-dom';

interface Skill {
  name: string;
  level: number;
}

const skillGroups: { category: string; skills: Skill[] }[] = [
  {
    category: 'FRONTEND',
    skills: [
      { name: 'React', level: 8 },
      { name: 'TypeScript', level: 7 },
      { name: 'JavaScript', level: 8 },
      { name: 'CSS/HTML', level: 9 },
      { name: 'Angular', level: 8 },
    ],
  },
  {
    category: 'BACKEND',
    skills: [
      { name: 'Node.js', level: 7 },
      { name: 'Python', level: 7 },
      { name: 'SQL/MySQL', level: 7 },
      { name: 'Java', level: 8 },
      { name: 'Spring Boot', level: 7 },
      { name: 'C++/C#', level: 9 },
    ],
  },
  {
    category: 'TOOLS',
    skills: [
      { name: 'Git/GitHub', level: 8 },
      { name: 'Docker', level: 6 },
      { name: 'Bubble', level: 8 },
      { name: 'VS Code', level: 9 },
      { name: 'Figma', level: 9 },
      { name: 'Adobe/Canva', level: 9 },
      { name: 'Jira/Trello', level: 9 },
      { name: 'Slack/M.Teams', level: 9 },
    ],
  },
];

const SkillBar: React.FC<{ level: number }> = ({ level }) => {
  const filled = '█'.repeat(level);
  const empty  = '░'.repeat(10 - level);
  return (
    <span>
      <span className="skill-filled">{filled}</span>
      <span className="skill-empty">{empty}</span>
    </span>
  );
};

const Skills: React.FC = () => {
  return (
    <div className="page-container">
      <h1 style={{ color: 'var(--text-yellow)' }}>SKILLS.sys</h1>
      <p className="prompt-prefix" style={{ marginBottom: '30px' }}>
        Scanning installed packages...
      </p>

      {skillGroups.map(group => (
        <div key={group.category} style={{ marginBottom: '30px' }}>
          <h2>// {group.category}</h2>
          {group.skills.map(skill => (
            <div key={skill.name} style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
              padding: '8px 0',
              borderBottom: '1px solid var(--shadow)',
            }}>
              <span style={{ color: 'var(--text-dim)', minWidth: '150px' }}>{skill.name}</span>
              <SkillBar level={skill.level} />
              <span style={{ color: 'var(--text-yellow)', fontSize: '10px', marginLeft: '10px' }}>
                {skill.level * 10}%
              </span>
            </div>
          ))}
        </div>
      ))}
      <Link to="/about" className="pixel-btn">[ BACK ]</Link>
    </div>
  );
};

export default Skills;