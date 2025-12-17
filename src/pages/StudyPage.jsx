import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useStudyStore } from "../store/useStudyStore";
import JapaneseCharacter from "../components/JapaneseCharacter";
import { fontConfig } from "../data/fontConfig";

const StudyPage = () => {
  const {
    selectedType,
    selectedByType,
    studyQueue,
    currentIndex,
    isStudying,
    userAnswer,
    showAnswer,
    autoMode,
    showBackground,
    charactersFont,
    startStudy,
    nextCharacter,
    setUserAnswer,
    checkAnswer,
    toggleShowAnswer,
  } = useStudyStore();

  const inputRef = useRef(null);
  const [feedback, setFeedback] = useState(null);

  const selectedCharacters = selectedByType[selectedType] ?? [];
  const currentChar = isStudying && studyQueue.length > 0 && currentIndex < studyQueue.length 
    ? studyQueue[currentIndex] 
    : null;
  const fontFamily = fontConfig[charactersFont]?.fontFamily;

  // Focus sull'input quando inizia lo studio
  useEffect(() => {
    if (isStudying && inputRef.current) inputRef.current.focus();
  }, [isStudying, currentIndex]);

  // Reset feedback quando si passa al carattere successivo
  useEffect(() => {
    if (isStudying) setFeedback(null);
  }, [currentIndex, isStudying]);

  // Gestione tasti
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isStudying) return;

      // Spazio per mostrare risposta
      if (e.key === " " && !e.shiftKey) {
        e.preventDefault();
        toggleShowAnswer();
      }

      // Enter per verificare risposta (solo in modalità manuale)
      if (e.key === "Enter" && !autoMode && userAnswer.trim()) {
        e.preventDefault();
        handleCheckAnswer();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isStudying, autoMode, userAnswer, toggleShowAnswer]);

  const handleCheckAnswer = () => {
    const isCorrect = checkAnswer();
    setFeedback(isCorrect ? "correct" : "incorrect");

    if (isCorrect && !autoMode) {
      setTimeout(() => {
        nextCharacter();
        setFeedback(null);
      }, 1000);
    } else if (!isCorrect) {
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setUserAnswer(value);
    setFeedback(null);

    // In modalità automatica, verifica automaticamente quando la risposta è completa
    if (
      autoMode &&
      currentChar &&
      value.toLowerCase().trim() === currentChar.romaji.toLowerCase()
    ) {
      const isCorrect = checkAnswer();
      if (isCorrect) setFeedback("correct");
    }
  };

  const selectionLink = selectedType === "hiragana" ? "/hiragana" : "/katakana";

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="container mx-auto px-4">
        {!isStudying && (
          <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] px-4">
            <div className="w-full max-w-2xl">
              <div
                className={`${
                  showBackground ? "bg-base-100" : "bg-gray-800"
                } rounded-lg shadow-xl p-8`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-purple-100">
                      Study ({selectedType})
                    </h2>
                    <p className="text-gray-400 mt-1">
                      {selectedCharacters.length} caratteri selezionati
                    </p>
                  </div>
                  <Link to="/settings" className="btn btn-ghost btn-sm">
                    Impostazioni
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => startStudy(selectedType)}
                    disabled={selectedCharacters.length === 0}
                    className="btn btn-primary"
                  >
                    Inizia studio
                  </button>
                  <Link to={selectionLink} className="btn btn-outline">
                    Cambia selezione
                  </Link>
                </div>

                {selectedCharacters.length === 0 && (
                  <p className="text-sm text-red-300 mt-4">
                    Seleziona almeno un carattere in {selectionLink}.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {isStudying && studyQueue.length > 0 && currentIndex < studyQueue.length && (
          <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] px-4">
            <div
              className={`w-full max-w-4xl ${
                showBackground ? "" : "bg-gray-800 rounded-lg p-8"
              }`}
            >
              <div className="flex justify-between items-center mb-6">
                <div className="text-sm text-gray-400">
                  {currentIndex + 1} / {studyQueue.length}
                </div>
                <div className="flex items-center gap-2">
                  <Link to={selectionLink} className="btn btn-ghost btn-sm">
                    Selezione
                  </Link>
                  <Link to="/settings" className="btn btn-ghost btn-sm">
                    Impostazioni
                  </Link>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <div className="text-center mb-12 px-8 py-12">
                  <JapaneseCharacter
                    character={currentChar.character}
                    size="3xl"
                    className="font-bold text-purple-200 mb-6 leading-none"
                  />

                  <div className="h-12 flex items-center justify-center">
                    {showAnswer && (
                      <div className="text-3xl text-green-400 font-semibold">
                        {currentChar.romaji}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-8 w-full max-w-md">
                  <input
                    ref={inputRef}
                    type="text"
                    value={userAnswer}
                    onChange={handleInputChange}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !autoMode) {
                        e.preventDefault();
                        handleCheckAnswer();
                      }
                    }}
                    placeholder=""
                    className={`w-full text-center text-2xl bg-transparent border-none outline-none ${
                      feedback === "correct"
                        ? "text-green-400 caret-green-400"
                        : feedback === "incorrect"
                          ? "text-red-400 caret-red-400"
                          : "text-purple-300/20 caret-purple-400"
                    }`}
                    style={fontFamily ? { fontFamily } : {}}
                    autoFocus
                  />
                </div>

                <div className="h-12 mb-6 flex items-center justify-center">
                  {feedback && (
                    <div
                      className={`flex items-center justify-center gap-2 ${
                        feedback === "correct" ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {feedback === "correct" ? (
                        <>
                          <Check className="w-6 h-6" />
                          <span className="text-lg font-semibold">Corretto!</span>
                        </>
                      ) : (
                        <>
                          <X className="w-6 h-6" />
                          <span className="text-lg">
                            Risposta corretta: {currentChar.romaji}
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="h-16 text-center text-sm text-gray-400 space-y-1 mt-4 flex flex-col justify-center">
                  {autoMode ? (
                    <p>
                      Modalità automatica: la risposta corretta passa automaticamente al prossimo
                      carattere
                    </p>
                  ) : (
                    <>
                      <p>
                        Premi <kbd className="kbd kbd-sm">Enter</kbd> per verificare la risposta
                      </p>
                      <p>
                        Premi <kbd className="kbd kbd-sm">Spazio</kbd> per mostrare la risposta
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyPage;