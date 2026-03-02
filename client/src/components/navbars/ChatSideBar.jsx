import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import { useNavigate } from 'react-router-dom'

const ChatSideBar = ({ username, isModelOpen, setIsModelOpen, email, setToken }) => {
    const navigate = useNavigate()
    return (
        <div className={`sticky top-0 transform ${isModelOpen ? "translate-x-0" : "-translate-x-full"} transition-transform ease-in-out bg-zinc-950 border-r border-zinc-700 py-4 px-2 flex flex-col gap-4 z-10`}>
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
    )
}

export default ChatSideBar