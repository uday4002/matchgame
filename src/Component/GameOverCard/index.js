import './index.css'

const GameOverCard = props => {
  const {score, playAgain} = props
  return (
    <div className="game-score-card">
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
        alt="trophy"
        className="tropy-image"
      />
      <p className="your-score">YOUR SCORE</p>
      <p className="your-score-value">{score}</p>
      <button className="playagain-button" onClick={playAgain}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
          alt="reset"
          className="reset"
        />
        PLAY AGAIN
      </button>
    </div>
  )
}

export default GameOverCard
