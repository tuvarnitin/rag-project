import { useState, useEffect, useRef } from 'react';
import MessagePanel from '../../components/messgae/MessagePanel';
import PromptBox from '../../components/chat/PromptBox';
import { Link, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from "react-icons/io";
import ChatSideBar from '../../components/navbars/ChatSideBar';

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
        <div className='border-4 border-white'>
            <div className="relative flex min-h-screen text-foreground justify-center z-6 selection:bg-foreground selection:text-background">
                <Link to={"/"} className='fixed top-2 right-4 flex gap-2 py-0.5 pl-1 pr-2 rounded-sm cursor-pointer items-center w-fit bg-background hover:bg-foreground/10 shadow-xs shadow-foreground/10 z-10'>
                    <IoIosArrowBack /> Home
                </Link>
               <ChatSideBar
                    username={username}
                    isModelOpen={isModelOpen}
                    setIsModelOpen={setIsModelOpen}
                    email={email}
                    setToken={setToken}
               />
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
                        messagesEndRef={messagesEndRef}
                    />
                </div>
            </div>
        </div>
    );
};

export default Chat;