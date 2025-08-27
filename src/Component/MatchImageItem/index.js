import './index.css'

const MatchImageItem = props => {
  const {imageDetails, selectImage} = props
  const onImgeSelect = () => {
    selectImage(imageDetails.imageUrl)
  }
  return (
    <img
      src={imageDetails.thumbnailUrl}
      alt="match"
      className="match-image"
      onClick={onImgeSelect}
    />
  )
}

export default MatchImageItem
