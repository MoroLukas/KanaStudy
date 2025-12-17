import { useEffect, useMemo } from "react";
import { Play } from "lucide-react";
import { hiraganaColumns, katakanaColumns } from "../data/japaneseCharacters";
import { useStudyStore } from "../store/useStudyStore";
import JapaneseCharacter from "./JapaneseCharacter";

const CharacterSelection = ({ type, onStudy }) => {
  const {
    selectedType,
    setSelectedType,
    selectedByType,
    toggleCharacter,
    toggleColumn,
    selectAll,
    deselectAll,
    showBackground,
  } = useStudyStore();

  useEffect(() => {
    if (selectedType !== type) setSelectedType(type);
  }, [selectedType, setSelectedType, type]);

  const columns = useMemo(
    () => (type === "hiragana" ? hiraganaColumns : katakanaColumns),
    [type],
  );

  // Dividi le colonne in due righe
  const columnsPerRow = Math.ceil(columns.length / 2);
  const firstRowColumns = columns.slice(0, columnsPerRow);
  const secondRowColumns = columns.slice(columnsPerRow);

  const selectedCharacters = selectedByType[type] ?? [];

  const isColumnSelected = (columnCharacters) =>
    columnCharacters.every((char) =>
      selectedCharacters.some((c) => c.character === char.character),
    );

  const title = type === "hiragana" ? "Hiragana" : "Katakana";
  
  const renderColumn = (column, colIndex) => {
    const columnSelected = isColumnSelected(column.characters);
    return (
      <div key={colIndex} className="flex flex-col gap-1">
        <label className="flex items-center gap-2 cursor-pointer mb-1">
          <input
            type="checkbox"
            checked={columnSelected}
            onChange={() => toggleColumn(column.characters)}
            className="checkbox checkbox-primary checkbox-sm"
          />
          <span className="text-sm font-semibold text-purple-200">
            {column.name}
          </span>
        </label>

        <div className="flex flex-col gap-1">
          {column.characters.map((char) => {
            const isSelected = selectedCharacters.some(
              (c) => c.character === char.character,
            );
            return (
              <button
                key={char.character}
                onClick={() => toggleCharacter(char)}
                className={`btn btn-sm min-h-0 h-auto py-1.5 px-1 w-full ${
                  isSelected ? "btn-primary" : "btn-outline"
                }`}
              >
                <div className="text-center w-full overflow-hidden">
                  <JapaneseCharacter
                    character={char.character}
                    size="sm"
                    className="mb-0.5 break-all leading-tight whitespace-normal"
                  />
                  <div className="text-xs opacity-70 break-all">
                    {char.romaji}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto mb-8">
          <div
            className={`${
              showBackground ? "bg-base-100" : "bg-gray-800"
            } rounded-lg shadow-xl p-6`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div>
                <h2 className="text-2xl font-bold text-purple-100">
                  Seleziona i {title} da studiare
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {selectedCharacters.length} selezionati
                </p>
              </div>

              <button
                onClick={onStudy}
                disabled={selectedCharacters.length === 0}
                className="btn btn-primary gap-2"
              >
                <Play className="w-5 h-5" />
                Study
              </button>
            </div>

            <div className="flex gap-2 mb-4">
              <button onClick={selectAll} className="btn btn-sm btn-ghost">
                Seleziona tutti
              </button>
              <button onClick={deselectAll} className="btn btn-sm btn-ghost">
                Deseleziona tutti
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {/* Prima riga */}
              <div 
                className="grid gap-4"
                style={{ 
                  gridTemplateColumns: `repeat(${firstRowColumns.length}, minmax(0, 1fr))`
                }}
              >
                {firstRowColumns.map((column, colIndex) => renderColumn(column, colIndex))}
              </div>
              
              {/* Seconda riga */}
              {secondRowColumns.length > 0 && (
                <div 
                  className="grid gap-4"
                  style={{ 
                    gridTemplateColumns: `repeat(${secondRowColumns.length}, minmax(0, 1fr))`
                  }}
                >
                  {secondRowColumns.map((column, colIndex) => renderColumn(column, colIndex + firstRowColumns.length))}
                </div>
              )}
            </div>

            <div className="mt-6">
              <button
                onClick={onStudy}
                disabled={selectedCharacters.length === 0}
                className="btn btn-primary btn-lg w-full gap-2"
              >
                <Play className="w-5 h-5" />
                Study ({selectedCharacters.length} caratteri selezionati)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterSelection;



