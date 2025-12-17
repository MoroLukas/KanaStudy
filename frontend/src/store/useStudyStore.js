import { create } from 'zustand';
import { hiragana, katakana } from '../data/japaneseCharacters';

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const STORAGE_KEY = 'study-store';

// Funzione helper per salvare nello stato
const saveToLocalStorage = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ state }));
  } catch (e) {
    console.error('Error saving to localStorage:', e);
  }
};

// Funzione per caricare lo stato iniziale dal localStorage
const loadInitialState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        selectedByType: parsed.state?.selectedByType || { hiragana, katakana },
        autoMode: parsed.state?.autoMode ?? false,
        showBackground: parsed.state?.showBackground ?? true,
        charactersFont: parsed.state?.charactersFont ?? 'sans',
        continuousPlaying: parsed.state?.continuousPlaying ?? false,
        randomMode: parsed.state?.randomMode ?? true,
      };
    }
  } catch (e) {
    console.error('Error loading state from localStorage:', e);
  }
  return {
    selectedByType: { hiragana, katakana },
    autoMode: false,
    showBackground: true,
    charactersFont: 'sans',
    continuousPlaying: false,
    randomMode: true,
  };
};

const initialState = loadInitialState();

export const useStudyStore = create((set, get) => ({
  // Tipo di carattere selezionato: 'hiragana' o 'katakana'
  selectedType: 'hiragana',
  
  // Selezione persistente per tipo (di default: tutti i caratteri)
  selectedByType: initialState.selectedByType,

  // Coda di studio (shuffled) per la sessione corrente
  studyQueue: [],
  
  // Indice del carattere corrente nello studio
  currentIndex: 0,
  
  // Se lo studio è iniziato
  isStudying: false,
  
  // Risposta dell'utente
  userAnswer: '',
  
  // Se mostrare la risposta corretta
  showAnswer: false,
  
  // Modalità automatica (true) o manuale (false)
  autoMode: initialState.autoMode,
  
  // Mostra sfondo gradient (true) o sfondo semplice (false)
  showBackground: initialState.showBackground,
  
  // Impostazioni visibili
  // Font dei caratteri
  charactersFont: initialState.charactersFont,
  
  // Continuous Playing - continua all'infinito
  continuousPlaying: initialState.continuousPlaying,
  
  // Random Mode - ordine casuale (true) o ordine lista (false)
  randomMode: initialState.randomMode,
  
  // Seleziona tipo di carattere
  setSelectedType: (type) =>
    set({
      selectedType: type,
      isStudying: false,
      studyQueue: [],
      currentIndex: 0,
      userAnswer: '',
      showAnswer: false,
    }),

  // Legge la selezione del tipo corrente
  getSelectedCharacters: () => {
    const { selectedType, selectedByType } = get();
    return selectedByType[selectedType] ?? [];
  },
  
  // Toggle selezione carattere
  toggleCharacter: (character) => {
    const { selectedType, selectedByType } = get();
    const selectedCharacters = selectedByType[selectedType] ?? [];
    const isSelected = selectedCharacters.some(c => c.character === character.character);
    
    const newSelectedByType = isSelected
      ? { ...selectedByType, [selectedType]: selectedCharacters.filter(c => c.character !== character.character) }
      : { ...selectedByType, [selectedType]: [...selectedCharacters, character] };
    
    set({ selectedByType: newSelectedByType });
    saveToLocalStorage({ ...get(), selectedByType: newSelectedByType });
  },
  
  // Seleziona tutti i caratteri
  selectAll: () => {
    const { selectedType, selectedByType } = get();
    const characters = selectedType === 'hiragana' ? hiragana : katakana;
    const newSelectedByType = { ...selectedByType, [selectedType]: characters };
    set({ selectedByType: newSelectedByType });
    saveToLocalStorage({ ...get(), selectedByType: newSelectedByType });
  },
  
  // Deseleziona tutti i caratteri
  deselectAll: () => {
    const { selectedType, selectedByType } = get();
    const newSelectedByType = { ...selectedByType, [selectedType]: [] };
    set({ selectedByType: newSelectedByType });
    saveToLocalStorage({ ...get(), selectedByType: newSelectedByType });
  },
  
  // Toggle selezione colonna intera
  toggleColumn: (columnCharacters) => {
    const { selectedType, selectedByType } = get();
    const selectedCharacters = selectedByType[selectedType] ?? [];
    const columnChars = columnCharacters.map(c => c.character);
    const allSelected = columnChars.every(char => selectedCharacters.some(c => c.character === char));
    
    const newSelectedByType = allSelected
      ? { ...selectedByType, [selectedType]: selectedCharacters.filter(c => !columnChars.includes(c.character)) }
      : {
          ...selectedByType,
          [selectedType]: [
            ...selectedCharacters,
            ...columnCharacters.filter(char => !selectedCharacters.some(c => c.character === char.character)),
          ],
        };
    
    set({ selectedByType: newSelectedByType });
    saveToLocalStorage({ ...get(), selectedByType: newSelectedByType });
  },
  
  // Inizia lo studio
  startStudy: (typeOverride) => {
    const { selectedType, selectedByType, randomMode } = get();
    const type = typeOverride ?? selectedType;
    const selectedCharacters = selectedByType[type] ?? [];
    if (selectedCharacters.length === 0) return false;
    
    // Mescola i caratteri solo se randomMode è attivo
    const queue = randomMode ? shuffle(selectedCharacters) : [...selectedCharacters];
    set({ 
      selectedType: type,
      studyQueue: queue,
      isStudying: true,
      currentIndex: 0,
      userAnswer: '',
      showAnswer: false
    });

    return true;
  },
  
  // Prossimo carattere
  nextCharacter: () => {
    const { currentIndex, studyQueue, continuousPlaying, randomMode, selectedByType, selectedType } = get();
    const resetState = { userAnswer: '', showAnswer: false };
    
    if (currentIndex < studyQueue.length - 1) {
      set({ currentIndex: currentIndex + 1, ...resetState });
    } else {
      if (continuousPlaying) {
        const selectedCharacters = selectedByType[selectedType] ?? [];
        if (selectedCharacters.length > 0) {
          const newQueue = randomMode ? shuffle(selectedCharacters) : [...selectedCharacters];
          set({ studyQueue: newQueue, currentIndex: 0, ...resetState });
        } else {
          set({ isStudying: false, studyQueue: [], currentIndex: 0, ...resetState });
        }
      } else {
        set({ isStudying: false, studyQueue: [], currentIndex: 0, ...resetState });
      }
    }
  },
  
  // Imposta risposta utente
  setUserAnswer: (answer) => set({ userAnswer: answer }),
  
  // Verifica risposta
  checkAnswer: () => {
    const { userAnswer, studyQueue, currentIndex, autoMode } = get();
    const currentChar = studyQueue[currentIndex];
    if (!currentChar) return false;
    const isCorrect = userAnswer.toLowerCase().trim() === currentChar.romaji.toLowerCase();
    
    if (isCorrect && autoMode) {
      // Modalità automatica: vai avanti automaticamente
      setTimeout(() => {
        get().nextCharacter();
      }, 500);
    }
    
    return isCorrect;
  },
  
  // Mostra risposta
  toggleShowAnswer: () => {
    const { showAnswer } = get();
    set({ showAnswer: !showAnswer });
  },
  
  // Toggle modalità automatica
  setAutoMode: (auto) => {
    set({ autoMode: auto });
    saveToLocalStorage({ ...get(), autoMode: auto });
  },
  
  // Toggle sfondo
  setShowBackground: (show) => {
    set({ showBackground: show });
    saveToLocalStorage({ ...get(), showBackground: show });
  },
  
  // Imposta font dei caratteri
  setCharactersFont: (font) => {
    set({ charactersFont: font });
    saveToLocalStorage({ ...get(), charactersFont: font });
  },
  
  // Imposta Continuous Playing
  setContinuousPlaying: (continuous) => {
    set({ continuousPlaying: continuous });
    saveToLocalStorage({ ...get(), continuousPlaying: continuous });
  },
  
  // Imposta Random Mode
  setRandomMode: (random) => {
    set({ randomMode: random });
    saveToLocalStorage({ ...get(), randomMode: random });
  },
}));

