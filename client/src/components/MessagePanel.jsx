import React from 'react'
import Message from './Message'

const MessagePanel = ({ messages, isLoading, messagesEndRef }) => {
    return (
        <div className=" space-y-2 flex flex-col gap-8 pb-32 text-sm">
            {messages.map((msg, idx) => (
                <div key={`${crypto.randomUUID()}_${idx}`} className='flex w-full flex-col space-y-4'>

                    <Message msg={msg} />
                    {
                        idx !== 0 && idx !== messages.length - 1 &&
                        <div className='w-1/5 self-center border-t border-zinc-600 flex items-center justify-center relative'>
                            <span className='absolute scale-[0.8] opacity-65'>
                                🤖
                            </span>
                        </div>}
                </div>
            ))}
            {isLoading && (
                <div className="max-w-3xl px-14 py-4 text-gray-400 animate-pulse">
                    Thinking...
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>
    )
}

export default MessagePanel