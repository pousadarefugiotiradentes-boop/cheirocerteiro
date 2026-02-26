
import React, { useState, useEffect } from 'react';

const PREFIX = "O cheiro certeiro ";
const PHRASES = ["na hora certa.", "no lugar certo.", "com a pessoa certa."];

export const Typewriter: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const currentPhrase = PHRASES[index] || "";
    let timeout: number;
    if (subIndex === currentPhrase.length + 1 && !reverse) {
      timeout = window.setTimeout(() => setReverse(true), 2500);
    } else if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex(prev => (prev + 1) % PHRASES.length);
    } else {
      timeout = window.setTimeout(() => setSubIndex(prev => prev + (reverse ? -1 : 1)), reverse ? 40 : 100);
    }
    return () => timeout && clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  useEffect(() => {
    const blinkTimeout = setTimeout(() => setBlink(p => !p), 500);
    return () => clearTimeout(blinkTimeout);
  }, [blink]);

  return (
    <div className="text-xl md:text-4xl font-medium tracking-tight h-12 flex items-center justify-center">
      <span className="opacity-90"><span className="font-bold">{PREFIX}</span>{(PHRASES[index] || "").substring(0, subIndex)}</span>
      <span className={`${blink ? 'opacity-100' : 'opacity-0'} ml-1 font-thin`}>|</span>
    </div>
  );
};
