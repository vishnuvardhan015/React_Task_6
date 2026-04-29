import React, { useEffect, useState } from 'react';
import './App.css';

function Task_6() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const formatTime = (t) => {
    return new Date(t * 1000).toISOString().slice(11, 19);
  };

  useEffect(() => {
    let interval = null;
    
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handleStop = () => setIsRunning(false);
  const handleRestart = () => {
    setIsRunning(false);
    setTime(0);
  };

  return (
    <div className="container">
      <div className="stopwatch">
        <h1 className="time">{formatTime(time)}</h1>
        <div className="buttons">
          <button className="btn start" onClick={handleStart} disabled={isRunning}>
            Start
          </button>
          <button className="btn stop" onClick={handleStop} disabled={!isRunning}>
            Stop
          </button>
          <button className="btn reset" onClick={handleRestart}>
            Restart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Task_6;