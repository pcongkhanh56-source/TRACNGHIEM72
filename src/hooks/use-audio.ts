import { useCallback, useRef } from 'react';

export function useAudio() {
  const correctAudio = useRef<HTMLAudioElement | null>(null);
  const incorrectAudio = useRef<HTMLAudioElement | null>(null);

  if (!correctAudio.current && typeof window !== 'undefined') {
    correctAudio.current = new Audio('https://actions.google.com/sounds/v1/cartoon/magic_chime.ogg');
    incorrectAudio.current = new Audio('https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg');
  }

  const playCorrect = useCallback(() => {
    if (correctAudio.current) {
      correctAudio.current.currentTime = 0;
      correctAudio.current.play().catch(() => {});
    }
  }, []);

  const playIncorrect = useCallback(() => {
    if (incorrectAudio.current) {
      incorrectAudio.current.currentTime = 0;
      incorrectAudio.current.play().catch(() => {});
    }
  }, []);

  return { playCorrect, playIncorrect };
}
