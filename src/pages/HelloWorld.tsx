import React from 'react';
import { Link } from 'react-router-dom';

const HelloWorld: React.FC = () => {
  return (
    <div className="page-container">
      <h1 style={{ color: 'var(--text-yellow)' }}>HELLO_WORLD.exe</h1>
      <div className="pixel-box">
        <p className="prompt-prefix">Executing introduction sequence...</p>
        <br/>
        <p className="prompt-prefix">Name:     <span style={{ color: 'var(--text-yellow)' }}>Kalina Petkovska</span></p>
        <p className="prompt-prefix">Age:      <span style={{ color: 'var(--text-yellow)' }}>25 Years</span></p>
        <p className="prompt-prefix">Location: <span style={{ color: 'var(--text-yellow)' }}>Skopje, North Macedonia</span></p>
        <p className="prompt-prefix">Role:     <span style={{ color: 'var(--text-yellow)' }}>Fullstack Developer</span></p>
        <br/>
        <p className="prompt-prefix">Running bio.txt...</p>
        <br/>
        <p style={{ color: 'var(--text-dim)', lineHeight: '2' }}>
          Hey! I'm a Full Stack Developer who sees coding as a form of art, a way to express creativity while also building something real. I love finding that balance between making things look and feel great and making sure the logic behind it is just as solid.
          When I'm not coding, I'm probably watching esports, playing games, or rewatching a good film. Just started getting into reading too, so we'll see how that goes. One book at a time.
        </p>
        <br/>
        <p className="prompt-prefix">Process complete <span className="blink">_</span></p>
      </div>
      <br/>
      <Link to="/about" className="pixel-btn">[ BACK ]</Link>
    </div>
  );
};

export default HelloWorld;