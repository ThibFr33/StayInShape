import { Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import Login from './pages/Login'
import Header from './components/Header'
import './App.css'
import Dashboard from './pages/Dashboard'

function App() {
  

  return (
    <>
    <Header/>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path='/auth/register'element={<Register/>}/>
      <Route path='/auth/login' element={<Login/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
    </Routes>    
      
    </>
  )
}

export default App
