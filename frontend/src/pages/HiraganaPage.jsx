import { useNavigate } from "react-router-dom";
import CharacterSelection from "../components/CharacterSelection";
import { useStudyStore } from "../store/useStudyStore";

const HiraganaPage = () => {
  const navigate = useNavigate();
  const { startStudy } = useStudyStore();

  return (
    <CharacterSelection
      type="hiragana"
      onStudy={() => {
        const ok = startStudy("hiragana");
        if (ok) navigate("/study");
      }}
    />
  );
};

export default HiraganaPage;



