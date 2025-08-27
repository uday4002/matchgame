import './index.css'

const TabItem = props => {
  const {tabDetails, tabSelect, isActive} = props
  const onTabSelect = () => {
    tabSelect(tabDetails.tabId)
  }
  const activeTabClassName = isActive ? 'active-tab-item' : ''
  return (
    <li className="list-item">
      <button
        className={`tab-name ${activeTabClassName}`}
        onClick={onTabSelect}
      >
        {tabDetails.displayText}
      </button>
    </li>
  )
}

export default TabItem
