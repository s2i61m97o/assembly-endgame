import {useState} from "react";
import "./App.css";
import {languages} from "./assets/languages";

function App() {
  // State
  const [word, setWord] = useState("react");
  const [guessedLetters, setGuessedLetters] = useState([]);

  // Derived State

  // Static State
  const keys = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const languageChips = languages.map((language) => {
    const styles = {
      backgroundColor: language.backgroundColor,
      color: language.color,
    };
    return (
      <p className="chip" style={styles}>
        {language.name}
      </p>
    );
  });

  const letterEls = word
    .split("")
    .map((letter) => <p className="letter">{letter.toUpperCase()}</p>);

  const keyboard = keys.split("").map((letter) => {
    function onGuess() {
      setGuessedLetters((prevGuesses) => [...prevGuesses, letter]);
    }

    return (
      <button className="keys" onClick={onGuess}>
        {letter}
      </button>
    );
  });

  return (
    <>
      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word in under 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      <main>
      <section className="game-status">
        <h2>Farewell HTML & CSS</h2>
      </section>
      <section className="lang-chip-container">{languageChips}</section>
      <section className="word-container">{letterEls}</section>
      <section className="keyboard">{keyboard}</section>
      <button className="new-game">New Game</button>
      </main>
    </>
  );
}

export default App;
