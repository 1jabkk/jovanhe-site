'use client';

import { useEffect, useState } from 'react';

const phrases = [
  '我总向往远方，想亲眼见见书本里的世界',
  '保持创造，无限进步',
  '把读过的书、走过的路，慢慢写下来',
  '愿每一次记录，都让平凡的日子有迹可循',
];

export default function Typewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[phraseIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex < phrase.length) {
      timer = setTimeout(() => setCharIndex(charIndex + 1), 90);
    } else if (!deleting && charIndex === phrase.length) {
      timer = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIndex > 0) {
      timer = setTimeout(() => setCharIndex(charIndex - 1), 40);
    } else {
      timer = setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((phraseIndex + 1) % phrases.length);
        setCharIndex(0);
      }, 300);
    }

    return () => clearTimeout(timer);
  }, [charIndex, deleting, phraseIndex]);

  const text = phrases[phraseIndex].slice(0, charIndex);

  return (
    <>
      <span>{text}</span>
      <span className="type-cursor" />
    </>
  );
}
