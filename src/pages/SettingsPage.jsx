import FontSelector from "../components/FontSelector";
import { useStudyStore } from "../store/useStudyStore";

const SettingsPage = () => {
  const { 
    autoMode, 
    setAutoMode, 
    showBackground, 
    setShowBackground,
    continuousPlaying,
    setContinuousPlaying,
    randomMode,
    setRandomMode
  } = useStudyStore();

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div
            className={`${
              showBackground ? "bg-base-100" : "bg-gray-800"
            } rounded-lg shadow-xl p-6`}
          >
            <h2 className="text-2xl font-bold text-purple-100 mb-6">
              Impostazioni
            </h2>

            <div className="space-y-6">
              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text text-lg">Modalità automatica</span>
                  <input
                    type="checkbox"
                    className="toggle toggle-primary"
                    checked={autoMode}
                    onChange={(e) => setAutoMode(e.target.checked)}
                  />
                </label>
                <div className="label">
                  <span className="label-text-alt text-gray-400">
                    {autoMode
                      ? "La risposta corretta passa automaticamente al prossimo carattere"
                      : "Devi premere Enter per verificare la risposta e andare avanti"}
                  </span>
                </div>
              </div>

              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text text-lg">Sfondo gradient</span>
                  <input
                    type="checkbox"
                    className="toggle toggle-primary"
                    checked={showBackground}
                    onChange={(e) => setShowBackground(e.target.checked)}
                  />
                </label>
                <div className="label">
                  <span className="label-text-alt text-gray-400">
                    {showBackground
                      ? "I container centrali hanno sfondo colorato"
                      : "I container centrali hanno sfondo grigio scuro"}
                  </span>
                </div>
              </div>

              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text text-lg">Continuous Playing</span>
                  <input
                    type="checkbox"
                    className="toggle toggle-primary"
                    checked={continuousPlaying}
                    onChange={(e) => setContinuousPlaying(e.target.checked)}
                  />
                </label>
                <div className="label">
                  <span className="label-text-alt text-gray-400">
                    {continuousPlaying
                      ? "Continua all'infinito anche quando finisci tutti i caratteri"
                      : "Lo studio finisce quando completi tutti i caratteri"}
                  </span>
                </div>
              </div>

              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text text-lg">Random Mode</span>
                  <input
                    type="checkbox"
                    className="toggle toggle-primary"
                    checked={randomMode}
                    onChange={(e) => setRandomMode(e.target.checked)}
                  />
                </label>
                <div className="label">
                  <span className="label-text-alt text-gray-400">
                    {randomMode
                      ? "I caratteri vengono mostrati in ordine casuale"
                      : "I caratteri vengono mostrati nell'ordine della lista"}
                  </span>
                </div>
              </div>

              <FontSelector />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;



