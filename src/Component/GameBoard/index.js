import './index.css'
import {Component} from 'react'
import TabItem from '../TabItem'
import MatchImageItem from '../MatchImageItem'
import GameOverCard from '../GameOverCard'

class GameBoard extends Component {
  constructor(props) {
    super(props)
    this.state = {
      randomImage: props.imagesList[0].imageUrl,
      score: 0,
      timeInSeconds: 60,
      activeTab: props.tabsList[0].tabId,
      showGameOverCard: false,
      remainingImages: props.imagesList.slice(1),
    }
  }

  componentDidMount() {
    this.timerId = setInterval(this.tick, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  tick = () => {
    this.setState(prevState => {
      if (prevState.timeInSeconds >= 1) {
        return {timeInSeconds: prevState.timeInSeconds - 1}
      } else {
        clearInterval(this.timerId)
        return {showGameOverCard: true}
      }
    })
  }

  onTabSelect = tabId => {
    this.setState({activeTab: tabId})
  }

  selectImage = imageUrl => {
    const {imagesList} = this.props
    const {score, remainingImages} = this.state
    const shuffledImagesList = [...remainingImages].sort(
      () => Math.random() - 0.5,
    )
    const updatedRandomImage = shuffledImagesList[0].imageUrl
    this.setState(prevState => {
      if (prevState.randomImage === imageUrl && score < imagesList.length) {
        return {
          randomImage: updatedRandomImage,
          score: prevState.score + 1,
          remainingImages: remainingImages.filter(
            eachItem => eachItem.imageUrl !== updatedRandomImage,
          ),
        }
      } else if (score === imagesList.length) {
        clearInterval(this.timerId)
        return {showGameOverCard: true}
      } else {
        clearInterval(this.timerId)
        return {showGameOverCard: true}
      }
    })
  }

  playAgain = () => {
    const {imagesList, tabsList} = this.props
    this.setState({
      showGameOverCard: false,
      score: 0,
      timeInSeconds: 60,
      randomImage: imagesList[0].imageUrl,
      activeTab: tabsList[0].tabId,
    })
    this.timerId = setInterval(this.tick, 1000)
  }

  render() {
    const {tabsList, imagesList} = this.props
    const {randomImage, score, timeInSeconds, activeTab, showGameOverCard} =
      this.state
    const tabSpecifiedImages = imagesList.filter(
      eachItem => eachItem.category === activeTab,
    )

    return (
      <div className='game-board-container'>
        <ul className='nav-bar'>
          <>
            <li className='list-item'>
              <img
                src='https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png'
                alt='website logo'
                className='app-logo'
              />
            </li>
          </>
          <li className='list-item'>
            <div className='score-timer-container'>
              <p className='score'>
                Score: <span className='score-value'>{score}</span>
              </p>
              <div className='timer-container'>
                <img
                  src='https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png'
                  alt='timer'
                  className='timer-image'
                />
                <p className='timer'>{timeInSeconds} sec</p>
              </div>
            </div>
          </li>
        </ul>

        <div className='game-container'>
          {showGameOverCard ? (
            <GameOverCard score={score} playAgain={this.playAgain} />
          ) : (
            <>
              <img src={randomImage} className='random-image' alt='match' />
              <ul className='tabs-container'>
                {tabsList.map(eachItem => (
                  <TabItem
                    key={eachItem.tabId}
                    tabDetails={eachItem}
                    tabSelect={this.onTabSelect}
                    isActive={activeTab === eachItem.tabId}
                  />
                ))}
              </ul>
              <ul className='match-images-container'>
                {tabSpecifiedImages.map(eachItem => (
                  <li key={eachItem.id}>
                    <button>
                      <MatchImageItem
                        imageDetails={eachItem}
                        selectImage={this.selectImage}
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    )
  }
}

export default GameBoard
