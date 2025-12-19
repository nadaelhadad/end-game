import { useState } from "react"
import { languages } from "./components/languages"
import { clsx } from "clsx"
import { getFarewellText, getRandomWord } from "./components/utils.js"
import Confetti from "react-confetti"

export default function AssemblyEndgame() {



  const [currentWord, setCurrentWord] = useState(getRandomWord())
  const [guessedLetters, setGuessedLetters] = useState([])

  const alphabet = "abcdefghijklmnopqrstuvwxyz"

  const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length
  console.log(wrongGuessCount)


  const isGameWon = currentWord.split("").every(letter => guessedLetters.includes(letter))
  const isGameLost = wrongGuessCount >= languages.length - 1
  const isGameOver = isGameWon || isGameLost

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
  const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

  function addGuessedLetter(letter) {
    setGuessedLetters(prevLetters =>
      prevLetters.includes(letter) ?
        prevLetters :
        [...prevLetters, letter]
    )
  }


  const languageElements = languages.map((lang, indx) => {
    const isLanguageLost = indx < wrongGuessCount
    /* const className=clsx("chip" ,isLanguageLost&& "lost") */

    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color
    }
    return (
      <span
        className={`chip ${isLanguageLost ? "lost" : " "}`}
        style={styles}
        key={lang.name}
      >
        {lang.name}
      </span>
    )
  })

  const letterElements = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter) && currentWord.includes(letter)
    const letterClassName = clsx(isGameLost && !guessedLetters.includes(letter) && "missed-letters")
    return (
      <span key={index} className={letterClassName}>{shouldRevealLetter ? letter.toUpperCase() : null}</span>
    )
  })

  const keyboardElements = alphabet.split("").map(letter => {
    const isCorrect = guessedLetters.includes(letter) && currentWord.includes(letter)
    const isWrong = guessedLetters.includes(letter) && !currentWord.includes(letter)

    const className = clsx({
      wrong: isWrong,
      correct: isCorrect
    })

    /*    console.log(className) */
    return (
      <button
        className={className}
        key={letter}
        onClick={() => addGuessedLetter(letter)}
        disabled={isGameOver}
      >
        {letter.toUpperCase()}
      </button>
    )
  })


  const gameStatusClass = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && isLastGuessIncorrect
  })

  const restartGame = function () {
    setGuessedLetters([])
    setCurrentWord(getRandomWord())
  }
  return (
    <main>
      {
        isGameWon && <Confetti
        recycle={false}
        numberOfPieces={1000}
        />
      }
      <header>
        <h1>Assembly: Endgame</h1>
        <p>Guess the word within 8 attempts to keep the
          programming world safe from Assembly!</p>
      </header>
      <section className={gameStatusClass}>
        {isGameOver ? (
          isGameWon ? (
            <>
              <h2>You win!</h2>
              <p>Well done! 🎉</p>
            </>
          ) : (
            <>
              <h2>Game over!</h2>
              <p>You lost! Better start learning assembly</p>
            </>
          )
        ) : (
          isLastGuessIncorrect ? (<p className="farewell-message">{getFarewellText(languages[wrongGuessCount - 1]?.name)}
          </p>) : null
        )
        }
      </section>


      <section className="language-chips">
        {languageElements}
      </section>
      <section className="word">
        {letterElements}
      </section>
      <section className="keyboard">
        {keyboardElements}
      </section>
      {isGameOver && <button onClick={restartGame} className="new-game">New Game</button>}
    </main>
  )
}