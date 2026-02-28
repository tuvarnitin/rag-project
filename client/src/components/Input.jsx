import React from 'react'

const Input = ({input}) => {
  return (
      <div className="w-[80%] flex items-center">
          <input
              className="w-full text-white focus:outline-none"
              ref={input}
              name='query'
              placeholder="Ask your query"
          />
      </div>
  )
}

export default Input