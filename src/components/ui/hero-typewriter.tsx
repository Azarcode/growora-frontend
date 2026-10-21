'use client';

import { useEffect, useState } from 'react';

const PHRASES = [
  'Abu Dhabi & UAE',
  'Dubai Free Zones',
  '100% Foreign Ownership',
  'Mainland & Offshore',
];

export function HeroTypewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIndex];

    if (isPaused) {
      const pause = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 1800);
      return () => clearTimeout(pause);
    }

    if (!isDeleting && displayed === current) {
      setIsPaused(true);
      return;
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % PHRASES.length);
      return;
    }

    const speed = isDeleting ? 40 : 70;
    const timer = setTimeout(() => {
      setDisplayed(
        isDeleting
          ? current.slice(0, displayed.length - 1)
          : current.slice(0, displayed.length + 1),
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, isPaused, phraseIndex]);

  return (
    <span className="relative inline-block text-[#001254]">
      {displayed}
      <span className="inline-block w-[3px] h-[0.85em] bg-[#001254] ml-0.5 align-middle rounded-sm animate-[cursor-blink_1s_step-start_infinite]" />
      <style>{`@keyframes cursor-blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
    </span>
  );
}
