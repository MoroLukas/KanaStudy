import { useNavigate } from "react-router-dom";
import CharacterSelection from "../components/CharacterSelection";
import { useStudyStore } from "../store/useStudyStore";

const KatakanaPage = () => {
  const navigate = useNavigate();
  const { startStudy } = useStudyStore();

  return (
    <CharacterSelection
      type="katakana"
      onStudy={() => {
        const ok = startStudy("katakana");
        if (ok) navigate("/study");
      }}
    />
  );
};

export default KatakanaPage;



