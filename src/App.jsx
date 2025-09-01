import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './pages/About'
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import OurApp from './pages/OurApp'
import Contact from './pages/Contact'
import Login from './components/Login'
import Not from './components/NotFound'


function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/our-app" element={<OurApp/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/portfolio" element={<Not/>}/>
      <Route path="/how_it_works" element={<Not/>}/>
      <Route path="/pricing" element={<Not/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
