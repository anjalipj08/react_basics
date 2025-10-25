
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import PageNotFound from './pages/PageNotFound'
import CounterPage from './pages/CounterPage'
import EventHandling from './pages/EventHandling'
import Calculator from './pages/Calculator'
import DecimalConvertion from './pages/DecimalConvertion'
function App() {
  
  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>} />
        <Route path='/Login' element={<Login/>} />
        <Route path='/Register' element={<Register/>} />
        <Route path='/CounterPage' element={<CounterPage/>} />
        <Route path='/EventHandling' element={<EventHandling/>} />
        <Route path='/Calculator' element={<Calculator/>} />
        <Route path='/DecimalConvertion' element={<DecimalConvertion/>} />
        <Route path='*' element={<PageNotFound/>} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
