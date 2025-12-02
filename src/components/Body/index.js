import ConfigurationContext from '../../context/ConfigurationContext'
import './index.css'

const Body = () => (
  <ConfigurationContext.Consumer>
    {value => {
      const {showContent, showLeftNavbar, showRightNavbar} = value
      return (
        <div className="body-container">
          {/* Conditional rendering for Left Navbar Menu */}
          {showLeftNavbar && (
            <div className="body-element left-navbar">
              {/* Corrected Heading based on requirements */}
              <h1 className="navbar-heading">Left Navbar Menu</h1>
              <ul className="navbar-list">
                <li className="list-item">Item 1</li>
                <li className="list-item">Item 2</li>
                <li className="list-item">Item 3</li>
              </ul>
            </div>
          )}
          {/* Conditional rendering for Content */}
          {showContent && (
            <div className="body-element content">
              <h1 className="content-heading">Content</h1>
              <p className="content-text">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris.
              </p>
            </div>
          )}
          {/* Conditional rendering for Right Navbar */}
          {showRightNavbar && (
            <div className="body-element right-navbar">
              <h1 className="navbar-heading">Right Navbar</h1>
              <p className="right-navbar-ad">Ad 1</p>
              <p className="right-navbar-ad">Ad 2</p>
            </div>
          )}
        </div>
      )
    }}
  </ConfigurationContext.Consumer>
)

export default Body
