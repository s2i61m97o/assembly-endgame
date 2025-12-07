import {useState, useEffect, useRef} from "react";
import {clsx} from "clsx";
import {languages} from "./assets/languages";
import {getFarewellText, getRandomWord} from "./assets/utils";
import Confetti from "react-confetti";
import Typewriter from "typewriter-effect";
import "./App.css";

function App() {
  // State
  const [word, setWord] = useState(() => getRandomWord());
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
  const newGameBtn = useRef(null);

  useEffect(() => {
    function handleKeyPress(e) {
      if (
        ![e.ctrlKey, e.altKey, e.shiftKey, e.eventKey].some(
          (pressed) => pressed === true
        )
      ) {
        if (!isGameOver) {
          const validatePattern = /^[a-zA-Z]$/;
          if (
            validatePattern.test(e.key) &&
            !guessedLetters.includes(e.key.toLowerCase())
          ) {
            setGuessedLetters((prevGuesses) => [
              ...prevGuesses,
              e.key.toLowerCase(),
            ]);
          }
        }
      }
    }

    window.addEventListener("keydown", handleKeyPress);

    return () => window.removeEventListener("keydown", handleKeyPress);
  });

  useEffect(() => {
    if (isGameOver) {
      newGameBtn.current.focus();
    }
  }, [isGameOver]);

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
        <p
          key={index}
          className={clsx("chip", wrongGuessCount > index && "animate-rotate")}
          style={styles}
        >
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
      return "You Won!";
    }

    if (isGameLost) {
      return "Game Over";
    }

    if (wrongLastGuess) {
      return getFarewellText(languages[wrongGuessCount - 1].name);
    }
  }

  const statusColor = isGameWon
    ? "won"
    : isGameLost
    ? "lost"
    : wrongLastGuess
    ? "wrong"
    : undefined;

  function startNewGame() {
    setWord(getRandomWord());
    setGuessedLetters([]);
  }

  return (
    <>
      {isGameWon && <Confetti numberOfPieces={250} recycle={true} />}
      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word in under 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      <main>
        <section className={clsx("game-status", statusColor)}>
          {
            <h2>
              {isGameOver ? (
                getGameStatus()
              ) : (
                <Typewriter
                  options={{
                    strings: [getGameStatus()],
                    autoStart: true,
                    loop: isGameOver,
                    cursor: "",
                    delay: 50,
                    pauseFor: 2500,
                  }}
                />
              )}
            </h2>
          }
        </section>
        <section className="lang-chip-container">{languageChips}</section>
        <section className="word-container">{letterEls}</section>
        <section className="keyboard">{keyboard}</section>
        <button
          className={clsx("new-game", isGameOver && "show-button")}
          onClick={startNewGame}
          ref={newGameBtn}
        >
          New Game
        </button>
      </main>
    </>
  );
}

export default App;
