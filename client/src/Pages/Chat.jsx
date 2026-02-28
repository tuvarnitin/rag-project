import { useState, useEffect, useRef } from 'react';
import MessagePanel from '../components/MessagePanel';
import PromptBox from '../components/PromptBox';
import { useNavigate } from 'react-router-dom';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Chat = ({ isLoggin, setToken, token }) => {
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")

    const [messages, setMessages] = useState([
        {
            role: 'assistant', content: {
                message: 'Hello! How can I help you today?',
                file: null
            }
        }
    ]);

    // Auto-scroll to the bottom when messages change
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (!token) {
            navigate('/login')
        }
        const username = localStorage.getItem('username')
        setUsername(username)
        const email = localStorage.getItem('email')
        setEmail(email)
    }, [token])

    const [isModelOpen, setIsModelOpen] = useState(false)

    return (
        <>
            <div className="relative flex min-h-screen text-foreground justify-center z-6 selection:bg-foreground selection:text-background">
                <div className={`absolute w-70 h-screen top-0 left-0 transform  ${isModelOpen ? "translate-x-0" : "-translate-x-full"} transition-all ease-in-out bg-zinc-950 border-r border-zinc-700 py-4 px-2 flex flex-col gap-4 z-3`}>
                    <div className='flex gap-3 items-center'>
                        <div className='w-8 h-8 rounded-full border flex items-center justify-center'>
                            {
                                username
                                &&
                                <h1 className='text-xl font-extrabold'>
                                    {username[0].toUpperCase()}
                                </h1>}
                        </div>
                        <div>
                            <p className='text-[max(0.9vw,10px)] leading-[max(1vw,12px)] text-zinc-300 font-semibold'>{email}</p>
                            <p className='text-[max(0.9vw,10px)] leading-[max(1vw,12px)] text-zinc-300'>{username}</p>
                        </div>
                    </div>
                    <div>
                        <button className='text-xs bg-red-900 text-white cursor-pointer w-full rounded-full py-1 px-1.5' onClick={() => {
                            localStorage.clear()
                            setToken("")
                            navigate('/')
                        }}>Logout</button>
                    </div>
                    {/* Toggel button */}
                    <div
                        onClick={() => setIsModelOpen(prev => !prev)}
                        className='w-6 h-10 border border-zinc-700 absolute top-2 -right-6 bg-zinc-950 rounded-tr-sm rounded-br-sm border-l-0 grid place-items-center cursor-pointer'>
                        {
                            isModelOpen
                                ?
                                <IoIosArrowBack />
                                :
                                <IoIosArrowForward />
                        }
                    </div>
                </div>
                {/* Main Chat Area */}
                <div className="flex-1 flex flex-col relative p-4 max-w-2xl py-10">
                    <MessagePanel
                        messages={messages}
                        isLoading={isLoading}
                        messagesEndRef={messagesEndRef}
                    />
                    {/* Input Area */}
                    <PromptBox
                        isLoading={isLoading}
                        setMessages={setMessages}
                        setIsLoading={setIsLoading}
                    />
                </div>
            </div>
        </>
    );
};

export default Chat;

{/* */ }