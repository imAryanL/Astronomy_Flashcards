import { useState } from 'react'
import './App.css'
import Card from './Card'

function App() {
  const [cards] = useState([
    // Easy Questions
    { 
      question: "What is the farthest planet from the Sun?", 
      answer: "Neptune", 
      difficulty: "easy", 
      image: "./src/assets/neptune.png" 
    },
    { 
      question: "Which planet is known as the Red Planet?", 
      answer: "Mars", 
      difficulty: "easy", 
      image: "./src/assets/mars.png" 
    },
    { 
      question: "What is the name of our galaxy?", 
      answer: "The Milky Way", 
      difficulty: "easy",
      image: "./src/assets/milkway.png" 
    },

    // Medium Questions
    { 
      question: "What is a light year?", 
      answer: "The distance light travels in one year", 
      difficulty: "medium",
      image: "./src/assets/lightyear.png"
    },
    { 
      question: "How many planets are in our Solar System?", 
      answer: "8 planets (since Pluto was reclassified as a dwarf planet)", 
      difficulty: "medium",
      image: "./src/assets/solar.png" 
    },
    { 
      question: "What causes the seasons on Earth?", 
      answer: "The tilt of Earth's axis as it orbits the Sun", 
      difficulty: "medium",
      image: "./src/assets/earth.png" 
    },
    { 
      question: "What is the nearest star to Earth?",
      answer: "The nearest star to Earth, apart from the Sun, is Proxima Centauri",
      difficulty: "medium",
      image: "./src/assets/proxima.png"
    },

    // Hard Questions
    { 
      question: "What is a black hole?", 
      answer: "A region of spacetime where gravity is so strong that nothing can escape from it", 
      difficulty: "hard",
      image: "./src/assets/blackhole.png" 
    },
    { 
      question: "What is dark energy?", 
      answer: "A hypothetical form of energy that exerts a negative pressure, behaving like the opposite of gravity", 
      difficulty: "hard",
      image: "./src/assets/dark_energy.png" 
    },
    { 
      question: "What is the Big Bang Theory?",
      answer: "An explanation about how the universe began. It suggests that the universe started from an extremely hot and dense single point, then expanded and cooled over the next 13.8 billion years to become the cosmos that we know today",
      difficulty: "hard",
      image: "./src/assets/bigbang.png"
    }
  ]);

  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);
  const [shownCards, setShownCards] = useState([]); // Track shown cards
  const [cardHistory, setCardHistory] = useState([]); // Track card history
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [masteredCards, setMasteredCards] = useState([]); // Add new state for mastered cards
  const [currentCardAnswered, setCurrentCardAnswered] = useState(false); // Add new state to track if current card was answered correctly

  const shuffleCards = () => {
    setShownCards([]); // Reset shown cards
    setCardHistory([]); // Reset card history
    const randomIndex = Math.floor(Math.random() * cards.length);
    setCurrentCardIndex(randomIndex);
  };

  const nextCard = () => {
    setCurrentCardAnswered(false); // Reset currentCardAnswered
    let availableCards = cards.filter((_, index) => 
      !shownCards.includes(index) && !masteredCards.includes(index)
    );
    
    // If all remaining cards have been shown, reset shown cards but keep mastered ones excluded
    if (availableCards.length === 0) {
      setShownCards([]);
      availableCards = cards.filter((_, index) => !masteredCards.includes(index));
    }

    // If there are no cards left to show (all mastered), don't proceed
    if (availableCards.length === 0) {
      alert("Congratulations! You've mastered all cards!");
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const selectedCardIndex = cards.indexOf(availableCards[randomIndex]);
    
    setCardHistory([...cardHistory, currentCardIndex]); // Add current card to history
    setCurrentCardIndex(selectedCardIndex);
    setShownCards([...shownCards, selectedCardIndex]);
  };

  const previousCard = () => {
    if (cardHistory.length > 0) {
      const prevIndex = cardHistory[cardHistory.length - 1];
      setCurrentCardIndex(prevIndex);
      setCardHistory(cardHistory.slice(0, -1)); // Remove last item from history
    }
  };

  const startGame = () => {
    setShowWelcome(false);
  };

  const handleStreak = (isCorrect) => {
    setCurrentCardAnswered(isCorrect); // Update currentCardAnswered
    if (isCorrect) {
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
      }
    } else {
      setCurrentStreak(0);
    }
  };

  const handleMasterCard = (cardIndex) => {
    setMasteredCards([...masteredCards, cardIndex]);
    // If the mastered card is the current card, move to next card
    if (cardIndex === currentCardIndex) {
      nextCard();
    }
  };

  return (
    <div className="app-container">
      <h1>🌟 Astronomy Flashcards 🚀</h1>
      <p>Explore the wonders of space and our universe!</p>
      <div className="stats-container">
        <p>Total Cards: {cards.length}</p>
        <p>Mastered Cards: {masteredCards.length}</p>
        <p className="streak-counter">
          Current Streak: {currentStreak} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Longest Streak: {longestStreak}
        </p>
      </div>
      
      {showWelcome ? (
        <>
          <Card 
            question="Welcome to Astronomy Flashcards!"
            answer="Click the 'Start' button below to begin your cosmic journey. Click cards to flip them and use the Next/Back buttons to navigate through cards."
          />
          <button onClick={startGame}>Start</button>
        </>
      ) : (
        <>
          <Card 
            question={cards[currentCardIndex].question}
            answer={cards[currentCardIndex].answer}
            difficulty={cards[currentCardIndex].difficulty}
            image={cards[currentCardIndex].image}
            onGuessResult={handleStreak}
          />
          <div className="button-container">
            <button onClick={previousCard} disabled={cardHistory.length === 0}>Back</button>
            <button onClick={nextCard}>Next</button>
            <button onClick={shuffleCards}>Shuffle</button>
            {currentCardAnswered && !masteredCards.includes(currentCardIndex) && (
              <button 
                onClick={() => handleMasterCard(currentCardIndex)}
                className="master-button"
                disabled={!cards[currentCardIndex]} // Disable if no card is selected
              >
                Mark as Mastered ⭐
              </button>
            )}
          </div>
        </>
      )}
      <h5>Aryan Lakhani &nbsp;&nbsp;&nbsp;&nbsp; Z number- Z23724811</h5>
    </div>
  )
}

export default App
