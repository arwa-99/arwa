import { useState, useEffect } from 'react';

interface TimerProps {
  taskId: string;
  initialTime?: number;
  onTimeUpdate?: (elapsedTime: number) => void;
  isRunning: boolean;
}

export function Timer({ initialTime = 0, onTimeUpdate, isRunning }: TimerProps) {
  const [elapsed, setElapsed] = useState(initialTime);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setElapsed((prev) => {
        const newTime = prev + 1;
        onTimeUpdate?.(newTime);
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, onTimeUpdate]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  return (
    <div className="text-lg font-mono font-semibold text-gray-800">
      {formatTime(elapsed)}
    </div>
  );
}
