import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ isLoggin, username, setToken }) => {
  const navigate = useNavigate()

  return (

    <nav className="fixed w-full backdrop-blur-xs z-10 flex items-center md:justify-between justify-center py-3 sm:py-5 px-4 sm:px-20 gap-3">
      <Link to={'/'} className="font-extrabold text-4xl hidden md:block">
        <img src="/images/1.png" className='w-[4vw] min-w-12' alt="" />
      </Link>
      <div className="flex w-full max-w-130 justify-evenly gap-2 sm:gap-8 border border-zinc-600 p-1 rounded-full">
        <a href={"#hero"} className='cursor-pointer py-1.5 px-2 rounded-full'>Home</a>
        <a href="#about" className='cursor-pointer py-1.5 px-2 rounded-full'>About</a>
        <a href={"#team"} className='cursor-pointer py-1.5 px-2 rounded-full'>Our Team</a>
        <Link to={"/chat"} className='cursor-pointer text-sm py-1.5 px-2 flex items-center justify-center border border-green-400 rounded-full'>Get Started</Link>
      </div>
      <div>
        {
          isLoggin ?
            <div className='flex-col items-center gap-0.5 hidden md:flex'>
              <h1 className='text-xs'>{username && username}</h1>
              <button className='text-xs bg-red-500 text-white cursor-pointer w-fit rounded-full py-1 px-1.5' onClick={() => {
                localStorage.clear()
                setToken("")
              }}>Logout</button>
            </div>
            :
            <button
              onClick={() => navigate("/login")}
              className='border border-green-400 py-1 px-3 rounded-full cursor-pointer hidden md:block text-sm'>
              Login
            </button>
        }
      </div>
    </nav>
  )
}

export default Navbar