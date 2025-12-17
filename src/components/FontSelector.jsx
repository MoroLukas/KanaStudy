// components/FontSelector.jsx
import { useStudyStore } from '../store/useStudyStore';
import { fontConfig } from '../data/fontConfig';

const FontSelector = () => {
  const { charactersFont, setCharactersFont } = useStudyStore();
  
  // Colori per ogni tipo di font
  const buttonColors = {
    sans: 'primary',
    serif: 'secondary', 
    mono: 'accent',
    arial: 'neutral' 
  };
  
  return (
    <>
      <div className="divider mt-6 mb-4"></div>
      
      <div className="text-center mb-2">
        <h3 className="text-xl font-semibold mb-1">Font dei caratteri</h3>
        <p className="text-gray-400 text-sm">Seleziona un font da usare per tutti i caratteri</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-4">
        {Object.entries(fontConfig).map(([key, font]) => {
          const color = buttonColors[key];
          
          return (
            <button
              key={key}
              className={`btn h-24 flex flex-col items-center justify-center ${
                charactersFont === key 
                  ? `btn-${color}` 
                  : `btn-outline btn-${color}`
              }`}
              onClick={() => setCharactersFont(key)}
            >
              <span 
                className="text-3xl mb-2"
                style={{ fontFamily: font.fontFamily }}
              >
                {font.previewChar}
              </span>
              <span className="text-xs">{font.name}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};

export default FontSelector;