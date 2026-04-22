import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const CELL = 16;
const COLS = 40;
const ROWS = 24;

const Home: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let snake = [{ x: 20, y: 12 }];
    let dir = { x: 1, y: 0 };
    let nextDir = { x: 1, y: 0 };
    let food = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
    let animFrame: number;
    let lastTime = 0;
    const SPEED = 120;

    const getColor = (variable: string) =>
      getComputedStyle(document.body).getPropertyValue(variable).trim();

    const draw = (timestamp: number) => {
      if (timestamp - lastTime < SPEED) {
        animFrame = requestAnimationFrame(draw);
        return;
      }
      lastTime = timestamp;

      const textColor  = getColor('--text');
      const accentColor = getColor('--text-yellow');
      const bgColor    = getColor('--bg');

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // move snake
      dir = { ...nextDir };
      const head = {
        x: (snake[0].x + dir.x + COLS) % COLS,
        y: (snake[0].y + dir.y + ROWS) % ROWS,
      };

      // check self collision
      const hitSelf = snake.some(s => s.x === head.x && s.y === head.y);
      if (hitSelf) {
        snake = [{ x: 20, y: 12 }];
        dir = { x: 1, y: 0 };
        nextDir = { x: 1, y: 0 };
      } else {
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          food = {
            x: Math.floor(Math.random() * COLS),
            y: Math.floor(Math.random() * ROWS),
          };
        } else {
          snake.pop();
        }
      }

      // draw snake
      ctx.font = `${CELL}px "Press Start 2P", monospace`;
      ctx.fillStyle = textColor;
      snake.forEach((seg, i) => {
        ctx.globalAlpha = i === 0 ? 0.9 : 0.4;
        ctx.fillText('█', seg.x * CELL, seg.y * CELL + CELL);
      });

      // draw food
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = accentColor;
      ctx.fillText('★', food.x * CELL, food.y * CELL + CELL);

      ctx.globalAlpha = 1;
      animFrame = requestAnimationFrame(draw);
    };

    // auto pilot AI
    const autoMove = () => {
      const head = snake[0];
      const dx = food.x - head.x;
      const dy = food.y - head.y;

      const options = [
        { x: 1,  y: 0  },
        { x: -1, y: 0  },
        { x: 0,  y: 1  },
        { x: 0,  y: -1 },
      ];

      // filter out reversals and self-collisions
      const safe = options.filter(d => {
        if (d.x === -dir.x && d.y === -dir.y) return false;
        const nx = (head.x + d.x + COLS) % COLS;
        const ny = (head.y + d.y + ROWS) % ROWS;
        return !snake.some(s => s.x === nx && s.y === ny);
      });

      if (safe.length === 0) return;

      // pick direction closest to food
      safe.sort((a, b) => {
        const da = Math.abs(food.x - (head.x + a.x)) + Math.abs(food.y - (head.y + a.y));
        const db = Math.abs(food.x - (head.x + b.x)) + Math.abs(food.y - (head.y + b.y));
        return da - db;
      });

      nextDir = safe[0];
    };

    const aiInterval = setInterval(autoMove, SPEED);
    animFrame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animFrame);
      clearInterval(aiInterval);
    };
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>

      {/* Snake canvas in background */}
      <canvas
        ref={canvasRef}
        width={COLS * CELL}
        height={ROWS * CELL}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.18,
          zIndex: 0,
        }}
      />

      {/* Foreground content */}
      <div
        className="page-container"
        style={{ position: 'relative', zIndex: 1, textAlign: 'center', paddingTop: '80px' }}
      >
        <div style={{ marginBottom: '40px' }}>
          <pre style={{ color: 'var(--text)', fontSize: '10px', lineHeight: '1.4' }}>
{`
 ██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗ 
 ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
 ██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
 ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
 ██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
 ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝ 
`}
          </pre>
        </div>

        <p style={{ color: 'var(--text-yellow)', marginBottom: '10px' }}>
          &gt; SYSTEM BOOT... OK
        </p>
        <p style={{ color: 'var(--text-yellow)', marginBottom: '10px' }}>
          &gt; LOADING USER: <span style={{ color: 'var(--text)' }}>KALINA_PETKOVSKA</span>
        </p>
        <p style={{ color: 'var(--text-yellow)', marginBottom: '40px' }}>
          &gt; ROLE: <span style={{ color: 'var(--text)' }}>FULLSTACK DEVELOPER</span>
          <span className="blink">_</span>
        </p>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/about"    className="pixel-btn">[ ENTER ]</Link>
          <Link to="/projects" className="pixel-btn">[ PROJECTS ]</Link>
          <Link to="/contact"  className="pixel-btn">[ CONTACT ]</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;