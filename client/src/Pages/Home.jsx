import Navbar from '../components/Navbar'
import OurTeam from './OurTeam'
import Hero from './Hero'
import WhatCanDo from './WhatCanDo'
import HowWorks from './HowWorks'
import ProblemSolves from './ProblemSolves'
import WhyDifferent from './WhyDifferent'
import Limitations from './Limitations'
import Improvement from './Improvement'
import Lenis from 'lenis'
import { useEffect, useState } from 'react'

// Initialize Lenis
const lenis = new Lenis({
    autoRaf: true
});

const Home = ({ isLoggin, setIsLoggin, setToken, token }) => {

    const [username, setUsername] = useState("")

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
        </div>
    )
}

export default Home