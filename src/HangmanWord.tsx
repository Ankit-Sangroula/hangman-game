import styles from "./HangmanWord.module.css";

type HangmanWordProps = {
  guessedLetters: string[];
  wordToGuess: string;
  reveal?: boolean;
};

export function HangmanWord({
  guessedLetters,
  wordToGuess,
  reveal = false,
}: HangmanWordProps) {
  return (
    <div className={styles.word}>
      {wordToGuess.split("").map((letter, index) => {
        const isGuessed = guessedLetters.includes(letter);

        return (
          <span className={styles.letter} key={index}>
            <span
              className={`${styles.hiddenLetter} ${
                isGuessed || reveal ? styles.visible : ""
              } ${!isGuessed && reveal ? styles.wrong : ""}`}
            >
              {letter}
            </span>
          </span>
        );
      })}
    </div>
  );
}