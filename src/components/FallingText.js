'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './FallingText.module.css';

export default function FallingText({ text, highlightWords = [] }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          // Optional: disconnect after first view if you only want it to animate once
          // observer.disconnect();
        } else {
          // Reset when out of view to re-animate on scroll up/down
          setInView(false);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');
  let globalCharIndex = 0;

  return (
    <span ref={containerRef} className={styles.fallingTextContainer}>
      {words.map((word, wordIndex) => {
        const isHighlight = highlightWords.includes(word);
        const chars = word.split('');
        
        return (
          <span key={wordIndex} className={styles.word}>
            {chars.map((char, charIndex) => {
              globalCharIndex++;
              return (
                <span
                  key={charIndex}
                  className={`${styles.char} ${inView ? styles.inView : ''} ${isHighlight ? styles.gradient : ''}`}
                  style={{
                    transitionDelay: `${globalCharIndex * 0.04}s`,
                  }}
                >
                  {char}
                </span>
              );
            })}
            {/* Add space after each word except the last */}
            {wordIndex < words.length - 1 && <span className={styles.char}>&nbsp;</span>}
          </span>
        );
      })}
    </span>
  );
}
