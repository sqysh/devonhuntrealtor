import { useEffect, useRef, useState } from "react";
export type SqyshMessage = { id: number; text: string };

// Types a message out one letter at a time. `onType` fires after each letter with how many are showing.
// With `instant` (reduced motion) the whole message appears at once.
export function useTypewriter(
  message: SqyshMessage | null,
  speed: number,
  instant: boolean,
  onType?: (count: number, text: string) => void,
) {
  const [progress, setProgress] = useState({ id: -1, count: 0 });
  const typed = useRef(onType);

  useEffect(() => {
    typed.current = onType;
  }, [onType]);

  useEffect(() => {
    if (!message || instant) return;
    const { id, text } = message;
    let count = 0;
    const timer = setInterval(() => {
      count += 1;
      setProgress({ id, count });
      typed.current?.(count, text);
      if (count >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [message, speed, instant]);

  const length = message?.text.length ?? 0;
  const count = !message
    ? 0
    : instant
      ? length
      : progress.id === message.id
        ? progress.count
        : 0;
  return {
    text: message?.text.slice(0, count) ?? "",
    done: Boolean(message) && count >= length,
  };
}
