import { useState, useEffect } from 'react';
import './Card.css';

function Card({ question, answer, difficulty, image, onGuessResult }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [userGuess, setUserGuess] = useState('');
  const [guessStatus, setGuessStatus] = useState(null); // null, 'correct', or 'incorrect'

  useEffect(() => {
    // Reset states when question changes (new card is shown)
    setUserGuess('');
    setGuessStatus(null);
    setIsFlipped(false);
  }, [question]);

  const checkAnswer = (userAnswer, correctAnswer) => {
    // Convert both to lowercase and trim
    userAnswer = userAnswer.toLowerCase().trim();
    correctAnswer = correctAnswer.toLowerCase().trim();

    // For short answers (less than 50 characters), require exact match
    if (correctAnswer.length < 50) {
      return userAnswer === correctAnswer;
    }

    // For longer answers, check if the user's answer contains key phrases
    const keyPhrases = correctAnswer.split(/[.,!?]/) // Split into phrases
      .map(phrase => phrase.trim())
      .filter(phrase => phrase.length > 10); // Only consider meaningful phrases

    // Calculate how many key phrases the user's answer contains
    const matchedPhrases = keyPhrases.filter(phrase => 
      userAnswer.includes(phrase) || 
      // Check for similar phrases (allow some variation)
      phrase.split(' ').some(word => 
        word.length > 4 && userAnswer.includes(word)
      )
    );

    // Consider it correct if user included at least 60% of key concepts
    return matchedPhrases.length >= Math.ceil(keyPhrases.length * 0.6);
  };

  const handleGuessSubmit = () => {
    const isCorrect = checkAnswer(userGuess, answer);
    setGuessStatus(isCorrect ? 'correct' : 'incorrect');
    onGuessResult?.(isCorrect); // Call the streak handler
  };

  const handleClick = () => {
    setIsFlipped(!isFlipped);
  };

  const DifficultyIndicator = () => (
    <div className="difficulty-indicator">
      <div className="difficulty-color"></div>
      {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
    </div>
  );

  return (
    <div className="card-container">
      <div className={`card ${isFlipped ? 'flipped' : ''} ${difficulty}`} onClick={handleClick}>
        <div className="card-inner">
          <div className="card-front">
            {difficulty && <DifficultyIndicator />}
            <p>{question}</p>
          </div>
          <div className="card-back">
            {difficulty && <DifficultyIndicator />}
            <p>{answer}</p>
            {image && <img src={image} alt={answer} className="card-image" />}
          </div>
        </div>
      </div>
      
      <div className="card-controls">
        <div className={`guess-container ${guessStatus || ''}`}>
          <input
            type="text"
            value={userGuess}
            onChange={(e) => setUserGuess(e.target.value)}
            placeholder="Enter your answer..."
            className="guess-input"
          />
          <button onClick={handleGuessSubmit} className="guess-submit">
            Submit Guess
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;