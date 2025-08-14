import React, { useState, useEffect } from 'react';

interface TypewriterEffectProps {
  staticText: string;
  dynamicTexts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  delayBetweenTexts?: number;
}

const TypewriterEffect: React.FC<TypewriterEffectProps> = ({
  staticText,
  dynamicTexts,
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenTexts = 2000
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentFullText = dynamicTexts[currentTextIndex];
    
    const timeout = setTimeout(() => {
      if (isPaused) {
        setIsPaused(false);
        setIsDeleting(true);
        return;
      }

      if (isDeleting) {
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % dynamicTexts.length);
        }
      } else {
        if (currentText.length < currentFullText.length) {
          setCurrentText(currentFullText.slice(0, currentText.length + 1));
        } else {
          setIsPaused(true);
        }
      }
    }, isPaused ? delayBetweenTexts : isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, isPaused, currentTextIndex, dynamicTexts, typingSpeed, deletingSpeed, delayBetweenTexts]);

  return (
    <div className="text-2xl font-semibold text-white leading-relaxed">
      {staticText}{' '}
      <span className="text-white/90">
        {currentText}
        <span className="animate-pulse">|</span>
      </span>
    </div>
  );
};

export default TypewriterEffect;