// components/JapaneseCharacter.jsx
import { useStudyStore } from '../store/useStudyStore';
import { fontConfig } from '../data/fontConfig';

const JapaneseCharacter = ({ character, className = '', size = 'base' }) => {
  const { charactersFont } = useStudyStore();
  const font = fontConfig[charactersFont];
  const fontFamily = font?.fontFamily ?? 'inherit';
  
  // Mappa dimensioni a classi Tailwind
  const sizeClasses = {
    sm: 'text-lg',
    base: 'text-2xl',
    lg: 'text-4xl',
    xl: 'text-6xl',
    '2xl': 'text-8xl',
    '3xl': 'text-9xl'
  };
  
  return (
    <span
      className={`${sizeClasses[size]} ${className}`}
      style={{ fontFamily }}
    >
      {character}
    </span>
  );
};

export default JapaneseCharacter;