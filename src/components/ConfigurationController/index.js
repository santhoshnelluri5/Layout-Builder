import ConfigurationContext from '../../context/ConfigurationContext'
import './index.css'

const ConfigurationController = () => (
  <ConfigurationContext.Consumer>
    {value => {
      const {
        showContent,
        showLeftNavbar,
        showRightNavbar,
        onToggleShowContent,
        onToggleShowLeftNavbar,
        onToggleShowRightNavbar,
      } = value

      return (
        <div className="configuration-controller-bg">
          <h1 className="layout-heading">Layout</h1>

          {/* Content Checkbox */}
          <div className="checkbox-container">
            <input
              type="checkbox"
              id="contentCheckbox"
              className="checkbox"
              checked={showContent}
              onChange={onToggleShowContent}
            />
            <label htmlFor="contentCheckbox" className="label-text">
              Content
            </label>
          </div>

          {/* Left Navbar Checkbox */}
          <div className="checkbox-container">
            <input
              type="checkbox"
              id="leftNavbarCheckbox"
              className="checkbox"
              checked={showLeftNavbar}
              onChange={onToggleShowLeftNavbar}
            />
            <label htmlFor="leftNavbarCheckbox" className="label-text">
              Left Navbar
            </label>
          </div>

          {/* Right Navbar Checkbox */}
          <div className="checkbox-container">
            <input
              type="checkbox"
              id="rightNavbarCheckbox"
              className="checkbox"
              checked={showRightNavbar}
              onChange={onToggleShowRightNavbar}
            />
            <label htmlFor="rightNavbarCheckbox" className="label-text">
              Right Navbar
            </label>
          </div>
        </div>
      )
    }}
  </ConfigurationContext.Consumer>
)

export default ConfigurationController
