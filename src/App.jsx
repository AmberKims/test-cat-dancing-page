import { useAnimation } from './hooks/useAnimation';
import { DancingCat } from './components/DancingCat';
import { AnimationControls } from './components/AnimationControls';
import './styles/global.css';

const STARS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  delay: `${(Math.random() * 3).toFixed(1)}s`,
  size: `${2 + Math.random() * 3}px`,
}));

export default function App() {
  const { isPlaying, toggle, speed, setSpeed } = useAnimation();

  return (
    <div className="app">
      <div className="stars" aria-hidden="true">
        {STARS.map(s => (
          <div
            key={s.id}
            className="star"
            style={{
              top: s.top,
              left: s.left,
              animationDelay: s.delay,
              width: s.size,
              height: s.size,
            }}
          />
        ))}
      </div>

      <header className="app-header">
        <h1 className="app-title">댄싱 캣!</h1>
        <p className="app-subtitle">우리 고양이가 춤을 춥니다</p>
      </header>

      <main className="stage">
        <DancingCat isPlaying={isPlaying} speed={speed} />
        <AnimationControls
          isPlaying={isPlaying}
          toggle={toggle}
          speed={speed}
          setSpeed={setSpeed}
        />
      </main>
    </div>
  );
}
