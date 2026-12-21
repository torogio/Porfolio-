import { useEffect, useState } from 'react';
import { formatBuenosAiresTime } from '../utils/portfolio';

export function useBuenosAiresClock(): string {
  const [time, setTime] = useState<string>(() => formatBuenosAiresTime(new Date()));

  useEffect(() => {
    const update = () => setTime(formatBuenosAiresTime(new Date()));
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return time;
}
