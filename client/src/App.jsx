import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Demo from './pages/Demo'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
		<Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/demo" element={<Demo />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
