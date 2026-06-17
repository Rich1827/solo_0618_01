import { useState, useEffect, useCallback } from 'react';

const GAME_TIME = 30;

function App() {
  const [gameState, setGameState] = useState('menu');
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);

  const startGame = useCallback(() => {
    setTimeLeft(GAME_TIME);
    setGameState('playing');
  }, []);

  const goToMenu = useCallback(() => {
    setGameState('menu');
  }, []);

  const quitGame = useCallback(() => {
    if (confirm('确定要退出游戏吗？')) {
      window.close();
    }
  }, []);

  useEffect(() => {
    if (gameState !== 'playing') return;

    if (timeLeft <= 0) {
      setGameState('failed');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  if (gameState === 'menu') {
    return (
      <div className="game-container menu-screen">
        <h1 className="game-title">游戏主菜单</h1>
        <div className="menu-buttons">
          <button className="game-btn primary" onClick={startGame}>
            开始游戏
          </button>
          <button className="game-btn danger" onClick={quitGame}>
            退出游戏
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    const progress = (timeLeft / GAME_TIME) * 100;
    return (
      <div className="game-container playing-screen">
        <h1 className="game-title">游戏进行中</h1>
        <div className="timer-display">
          <div className="timer-value">{timeLeft}s</div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className="game-hint">
          <p>游戏正在进行中，请在倒计时结束前完成任务...</p>
          <p className="hint-sub">时间归零则游戏失败</p>
        </div>
      </div>
    );
  }

  if (gameState === 'failed') {
    return (
      <div className="game-container failed-screen">
        <h1 className="game-title">游戏失败</h1>
        <div className="failed-message">
          <p className="failed-icon">😢</p>
          <p className="failed-text">时间已耗尽，游戏结束！</p>
        </div>
        <div className="menu-buttons">
          <button className="game-btn primary" onClick={startGame}>
            重新开始
          </button>
          <button className="game-btn secondary" onClick={goToMenu}>
            返回主菜单
          </button>
        </div>
      </div>
    );
  }

  return null;
}

export default App;
