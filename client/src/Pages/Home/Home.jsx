import Navbar from '../../components/navbars/Navbar'
import OurTeam from './Sections/OurTeam'
import Hero from './Sections/Hero'
import WhatCanDo from './Sections/WhatCanDo'
import HowWorks from './Sections/HowWorks'
import ProblemSolves from './Sections/ProblemSolves'
import WhyDifferent from './Sections/WhyDifferent'
import Limitations from './Sections/Limitations'
import Improvement from './Sections/Improvement'
import Lenis from 'lenis'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

// Initialize Lenis
const lenis = new Lenis({
    autoRaf: true
});

const Home = ({ isLoggin, setIsLoggin, setToken, token }) => {

    const [username, setUsername] = useState("")
    const [showFloatingButton, setShowFloatingButton] = useState(false)

    // Handle scroll to show/hide floating button
    useEffect(() => {
        const handleScroll = () => {
            // Show button when scrolled down more than 300px
            if (window.scrollY > 300) {
                setShowFloatingButton(true)
            } else {
                setShowFloatingButton(false)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const token = localStorage.getItem("token")
        setToken(token)

        const username = localStorage.getItem("username")
        setUsername(username)
    }, [])

    useEffect(() => {
        if (!token) {
            setIsLoggin(false)
        }
    }, [token])
    return (
        <div>
            <Navbar isLoggin={isLoggin} username={username} setToken={setToken} />
            <main className="relative z-2 flex flex-col items-center justify-center">
                <Hero />
                <ProblemSolves />
                <HowWorks />
                <WhatCanDo />
                <WhyDifferent />
                <Limitations />
                <Improvement />
                <OurTeam />
            </main>

            {/* Floating Get Started Button - appears on scroll */}
            {showFloatingButton && (
                <Link
                to={"/chat"}
                    className="fixed bottom-8 right-0 z-50 px-4 py-1 bg-background text-white font-semibold rounded-full shadow-lg border border-green-400 cursor-pointer hover:bg-green-700 transition-all duration-400 animate-fadeIn"
                >
                    Get Started
                </Link>
            )}
        </div>
    )
}

export default Home