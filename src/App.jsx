import { useState } from "react";

import Card from "./components/Card/Card";
import Scoreboard from "./components/Scoreboard/Scoreboard";

import { usePokemon } from "./hooks/usePokemon";
import { shuffleArray } from "./utils/shuffleArray";

function App() {
  const { pokemon, loading } = usePokemon();

  const [score, setScore] = useState(0);

  const [bestScore, setBestScore] = useState(0);

  const [clickedCards, setClickedCards] = useState([]);

  function handleCardClick(id) {
    if (clickedCards.includes(id)) {
      setScore(0);
      setClickedCards([]);
    } else {
      const newScore = score + 1;

      setScore(newScore);

      if (newScore > bestScore) {
        setBestScore(newScore);
      }

      setClickedCards([...clickedCards, id,]);
    }
  }

  const shufflePokemon = shuffleArray(pokemon);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <main className="app">
      <h1>Pokemon Memory Game</h1>

      <p className="instructions">Click a Pokémon once.<br />Clicking the same one twice resets your score.</p>

      <Scoreboard score={score} bestScore={bestScore} />

      <div className="card-grid">
        {shufflePokemon.map(
          (pokemon) => (
          <Card
            key={pokemon.id}
            pokemon={pokemon}
            handleClick={handleCardClick}
          />
          )
        )}
      </div>
    </main>
  );
}

export default App
