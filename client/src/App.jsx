import { Route, Routes, useNavigate } from 'react-router-dom'
import Home from './Pages/Home'
import Chat from './Pages/Chat'
import Register from './components/Register'
import Login from './components/Login'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Api } from '../Api'



export default function App() {
  const [isLoggin, setIsLoggin] = useState(false)
  const [token, setToken] = useState('')

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      setIsLoggin(true);
    }
  }, [token])

  useEffect(() => {

    const handleUnload = () => {
      const token = localStorage.getItem("token")
      if (!token) return

      navigator.sendBeacon(
        "http://localhost:3000/reset"
      )
    }

    window.addEventListener("unload", handleUnload)

    return () => {
      window.removeEventListener("unload", handleUnload)
    }

  }, [])


  return (
    <Routes>
      <Route path='/' element={<Home isLoggin={isLoggin} setIsLoggin={setIsLoggin} setToken={setToken} token={token} />} />
      <Route path='/chat' element={<Chat isLoggin={isLoggin} setToken={setToken} token={token} />} />
      <Route path="/login" element={
        <Login isLoggin={isLoggin} setToken={setToken} />
      } />
      <Route path="/register" element={<Register isLoggin={isLoggin} setToken={setToken} />} />
    </Routes>
  )
}
