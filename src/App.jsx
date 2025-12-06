import {useState} from "react";
import {clsx} from "clsx";
import {languages} from "./assets/languages";
import {getFarewellText, getRandomWord} from "./assets/utils";
import Confetti from "react-confetti";
import "./App.css";

function App() {
  // State
  const [word, setWord] = useState("react");
  const [guessedLetters, setGuessedLetters] = useState([]);

  // Derived State

  const wrongGuessCount = guessedLetters.filter(
    (letter) => !word.includes(letter)
  ).length;
  const isGameWon = word
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount === languages.length - 1;
  const isGameOver = isGameLost || isGameWon;
  const wrongLastGuess =
    !isGameOver &&
    wrongGuessCount > 0 &&
    !word.includes(guessedLetters[guessedLetters.length - 1]);

  // Static State
  const keys = "abcdefghijklmnopqrstuvwxyz";

  const languageChips = languages.map((language, index) => {

    const styles = {
      backgroundColor: language.backgroundColor,
      color: language.color,
    };
    return (
      <span
        key={index}
        className={clsx(wrongGuessCount > index && "animate-fall")}
      >
        <p key={index} className={clsx("chip", wrongGuessCount > index && "animate-rotate")} style={styles}>
          {language.name}
        </p>
      </span>
    );
  });

  const letterEls = word.split("").map((letter, index) => {
    const showLetter = guessedLetters.includes(letter) || isGameLost;
    const className = clsx(
      isGameLost && !guessedLetters.includes(letter) && "missed-letter"
    );
    return (
      <p className={className} key={index}>
        {showLetter ? letter.toUpperCase() : undefined}
      </p>
    );
  });

  const keyboard = keys.split("").map((letter) => {
    function onGuess() {
      setGuessedLetters((prevGuesses) =>
        prevGuesses.includes(letter) ? prevGuesses : [...prevGuesses, letter]
      );
    }

    const isGuessed =
      guessedLetters.length > 0 && guessedLetters.includes(letter);
    const isWrong = isGuessed && !word.includes(letter);
    const isRight = isGuessed && word.includes(letter);

    const className = clsx(
      "keys",
      isWrong && "wrong-letter",
      isRight && "right-letter"
    );

    return (
      <button
        key={letter}
        className={className}
        onClick={onGuess}
        disabled={isGameOver}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  function getGameStatus() {
    if (isGameWon) {
      return (
        <>
          <h2>You won!</h2>
          <p>Well done! 🎉</p>
        </>
      );
    }

    if (isGameLost) {
      return (
        <>
          <h2>Game Over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      );
    }

    if (wrongLastGuess)
      return <p>{getFarewellText(languages[wrongGuessCount - 1].name)}</p>;
  }

  const statusColor = isGameOver
    ? isGameWon
      ? "won"
      : "lost"
    : wrongLastGuess
    ? "wrong"
    : undefined;

  function startNewGame() {
    setWord(getRandomWord());
    setGuessedLetters([]);
  }

  return (
    <>
      {isGameWon && <Confetti />}
      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word in under 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      <main>
        <section className={clsx("game-status", statusColor)}>
          {getGameStatus()}
        </section>
        <section className="lang-chip-container">{languageChips}</section>
        <section className="word-container">{letterEls}</section>
        <section className="keyboard">{keyboard}</section>
        <button
          className={clsx("new-game", isGameOver && "show-button")}
          onClick={startNewGame}
        >
          New Game
        </button>
      </main>
    </>
  );
}

export default App;
