import Header from '../Header'
import Body from '../Body'
import Footer from '../Footer'
import './index.css'

const Layout = () => (
  <div className="layout-container">
    {/* Header and Footer are displayed unconditionally as per common layout structure */}
    <Header />
    <Body />
    <Footer />
  </div>
)

export default Layout
