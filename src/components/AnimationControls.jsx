export function AnimationControls({ isPlaying, toggle, speed, setSpeed }) {
  const speeds = [
    { label: '느리게', value: 0.5 },
    { label: '보통', value: 1 },
    { label: '빠르게', value: 2 },
  ];

  return (
    <div className="controls">
      <button
        className={`play-btn ${isPlaying ? 'playing' : 'stopped'}`}
        onClick={toggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '정지' : '댄스 시작!'}</span>
      </button>

      <div className="speed-controls" role="group" aria-label="댄스 속도">
        <span className="speed-label">속도</span>
        <div className="speed-buttons">
          {speeds.map(({ label, value }) => (
            <button
              key={value}
              className={`speed-btn ${speed === value ? 'active' : ''}`}
              onClick={() => setSpeed(value)}
              aria-pressed={speed === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="hint">Space 키로도 토글할 수 있어요!</p>
    </div>
  );
}
