'use client'

import { useState, useRef, useEffect } from 'react'

export default function Game() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [msg, setMsg] = useState('click the button')
  const [attempts, setAttempts] = useState(0)
  const [active, setActive] = useState(true)
  const [size, setSize] = useState(120)
  const btnRef = useRef(null)
  const containerRef = useRef(null)
  const [shakeIt, setShakeIt] = useState(false)
  const [bounceIt, setBounceIt] = useState(false)

  const messages = [
    'nope',
    'too slow (´･ω･`)',
    'try again (╯°□°)╯',
    'almost (｡◕‿◕｡)',
    'not quite (◔_◔)',
    'you can do better',
    'missed me (￣ω￣)',
    'so close (´｡• ᵕ •｡`)',
    'nice try (◕‿◕)',
    'keep going (•̀ᴗ•́)و',
    'you got this? ( ͡° ͜ʖ ͡°)',
    'nope nope nope',
    'too slow again',
    'haha (｡•̀ᴗ-)✧'
  ]

  const winMessages = [
    'fine you win (◡‿◡✿)',
    'ok ok you got me (´∀｀)♡',
    'i give up (｡♥‿♥｡)',
    'alright you win this time (￣▽￣*)ゞ',
    'congrats (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧'
  ]

  const getRandomPos = () => {
    if (!containerRef.current || !btnRef.current) return { x: 0, y: 0 }
    
    const box = containerRef.current.getBoundingClientRect()
    const button = btnRef.current.getBoundingClientRect()
    
    // calculate max position ensuring button stays completely inside
    let maxX = box.width - button.width
    let maxY = box.height - button.height
    
    // if button is somehow larger than container, clamp to 0
    if (maxX < 0) maxX = 0
    if (maxY < 0) maxY = 0
    
    // generate random position within bounds
    let randX = Math.random() * maxX
    let randY = Math.random() * maxY
    
    // keep away from edges by a small margin if possible
    if (maxX > 20) {
      randX = Math.min(Math.max(5, randX), maxX - 5)
    }
    if (maxY > 20) {
      randY = Math.min(Math.max(5, randY), maxY - 5)
    }
    
    return { x: randX, y: randY }
  }

  const moveButton = () => {
    if (!active) return
    
    const newPos = getRandomPos()
    setPos(newPos)
    setAttempts(prev => prev + 1)
    
    if (attempts > 0 && attempts % 4 === 0) {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)]
      setMsg(randomMsg)
      setShakeIt(true)
      setTimeout(() => setShakeIt(false), 300)
    }
    
    if (attempts > 10 && size > 70) {
      setSize(prev => prev - 3)
    }
    
    if (attempts >= 28) {
      setActive(false)
      const winMsg = winMessages[Math.floor(Math.random() * winMessages.length)]
      setMsg(winMsg)
      setBounceIt(true)
      setTimeout(() => setBounceIt(false), 500)
    }
  }

  const resetGame = () => {
    setAttempts(0)
    setActive(true)
    setSize(120)
    setMsg('click the button')
    setTimeout(() => {
      const newPos = getRandomPos()
      setPos(newPos)
    }, 50)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      const newPos = getRandomPos()
      setPos(newPos)
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        
        <div className="text-center mb-6">
          <p className="text-black text-xl font-bold">attempts: {attempts}/30</p>
        </div>

        <div className={`mb-6 ${shakeIt ? 'shake' : ''}`}>
          <p className="text-black text-base px-4 py-2">
            {msg}
          </p>
        </div>

        {/* visible container - the button stays inside this box */}
        <div 
          ref={containerRef}
          className="relative w-full max-w-2xl h-[450px] bg-gray-50 rounded-lg border-2 border-gray-400 shadow-sm overflow-hidden"
        >
          
          {active ? (
            <button
              ref={btnRef}
              onClick={moveButton}
              onMouseEnter={moveButton}
              style={{
                position: 'absolute',
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                width: `${size}px`,
                height: `${size}px`,
                transition: 'all 0.12s ease-out'
              }}
              className="bg-black text-white font-bold rounded-lg shadow-md flex items-center justify-center text-sm font-['Courier_New'] border border-gray-600 cursor-pointer"
            >
              <span className="select-none px-3 py-2">
                click me
              </span>
            </button>
          ) : (
            <div className={`flex flex-col items-center justify-center h-full ${bounceIt ? 'bounce' : ''}`}>
              <div className="text-center p-6">
                <h2 className="text-2xl font-bold text-black mb-3">you did it</h2>
                <p className="text-gray-700 mb-4">{attempts} attempts</p>
                <button
                  onClick={resetGame}
                  className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition text-sm font-['Courier_New'] cursor-pointer"
                >
                  play again
                </button>
              </div>
            </div>
          )}
        </div>

        {active && (
          <div className="mt-5 w-48 bg-gray-200 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-black h-full transition-all duration-300 rounded-full"
              style={{ width: `${(attempts / 30) * 100}%` }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
