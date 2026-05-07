'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

export default function Game() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [msg, setMsg] = useState('click the button')
  const [clicks, setClicks] = useState(0)
  const [attemptsLeft, setAttemptsLeft] = useState(30)
  const [gameState, setGameState] = useState('playing')
  const [size, setSize] = useState(120)
  const btnRef = useRef(null)
  const containerRef = useRef(null)
  const [shakeIt, setShakeIt] = useState(false)
  const [bounceIt, setBounceIt] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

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
    'keep going (•̀ᴗ•́)و'
  ]

  const getRandomPos = () => {
    if (!containerRef.current || !btnRef.current) return { x: 0, y: 0 }
    
    const box = containerRef.current.getBoundingClientRect()
    const button = btnRef.current.getBoundingClientRect()
    
    let maxX = box.width - button.width
    let maxY = box.height - button.height
    
    if (maxX < 0) maxX = 0
    if (maxY < 0) maxY = 0
    
    let randX = Math.random() * maxX
    let randY = Math.random() * maxY
    
    if (maxX > 20) {
      randX = Math.min(Math.max(5, randX), maxX - 5)
    }
    if (maxY > 20) {
      randY = Math.min(Math.max(5, randY), maxY - 5)
    }
    
    return { x: randX, y: randY }
  }

  const moveButton = () => {
    if (gameState !== 'playing') return
    const newPos = getRandomPos()
    setPos(newPos)
  }

  const handleClick = () => {
    if (gameState !== 'playing') return
    
    // Successful click
    const newClicks = clicks + 1
    setClicks(newClicks)
    
    // Move button after click
    moveButton()
    
    if (newClicks < 3) {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)]
      setMsg(randomMsg)
      setShakeIt(true)
      setTimeout(() => setShakeIt(false), 300)
    }
    
    // Button shrinks after each successful click
    if (newClicks === 1) setSize(100)
    if (newClicks === 2) setSize(80)
    
    // WIN CONDITION
    if (newClicks >= 3) {
      setGameState('win')
      setShowConfetti(true)
      setBounceIt(true)
      setTimeout(() => setBounceIt(false), 500)
      setTimeout(() => setShowConfetti(false), 3000)
      
      const savedScores = localStorage.getItem('gameScores')
      const scores = savedScores ? JSON.parse(savedScores) : []
      scores.push({ clicks: newClicks, attemptsUsed: 30 - attemptsLeft + 1, date: new Date().toISOString(), result: 'win' })
      localStorage.setItem('gameScores', JSON.stringify(scores.slice(-10)))
    }
  }
  
  const handleMiss = () => {
    if (gameState !== 'playing') return
    
    const newAttemptsLeft = attemptsLeft - 1
    setAttemptsLeft(newAttemptsLeft)
    
    const randomMsg = messages[Math.floor(Math.random() * messages.length)]
    setMsg(randomMsg)
    setShakeIt(true)
    setTimeout(() => setShakeIt(false), 300)
    
    // Move button on miss
    moveButton()
    
    // LOSE CONDITION
    if (newAttemptsLeft <= 0) {
      setGameState('lose')
      
      const savedScores = localStorage.getItem('gameScores')
      const scores = savedScores ? JSON.parse(savedScores) : []
      scores.push({ clicks: clicks, attemptsUsed: 30, date: new Date().toISOString(), result: 'lose' })
      localStorage.setItem('gameScores', JSON.stringify(scores.slice(-10)))
    }
  }

  // Auto-move when hovering near button
  useEffect(() => {
    if (gameState !== 'playing') return
    
    const handleMouseMove = (e) => {
      if (!btnRef.current) return
      
      const buttonRect = btnRef.current.getBoundingClientRect()
      const mouseX = e.clientX
      const mouseY = e.clientY
      
      // Check if mouse is within 60px of button
      const distanceX = Math.abs(mouseX - (buttonRect.left + buttonRect.width / 2))
      const distanceY = Math.abs(mouseY - (buttonRect.top + buttonRect.height / 2))
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY)
      
      if (distance < 80) {
        moveButton()
      }
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [gameState, pos]) // Re-run when button position changes

  const resetGame = () => {
    setClicks(0)
    setAttemptsLeft(30)
    setGameState('playing')
    setSize(120)
    setMsg('click the button')
    setShowConfetti(false)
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
    <div className="min-h-screen bg-white relative overflow-hidden">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10px`,
                backgroundColor: `hsl(${Math.random() * 360}, 80%, 60%)`,
                width: `${Math.random() * 8 + 4}px`,
                height: `${Math.random() * 8 + 4}px`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${Math.random() * 2 + 1}s`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}
        </div>
      )}
      
      <style jsx>{`
        @keyframes confettiFall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confettiFall linear forwards;
          position: absolute;
        }
      `}</style>
      
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        
        <nav className="flex gap-8 mb-6">
          <Link href="/" className="text-gray-600 hover:text-black text-sm">home</Link>
          <Link href="/game" className="text-black font-bold underline text-sm">game</Link>
          <Link href="/scores" className="text-gray-600 hover:text-black text-sm">scores</Link>
          <Link href="/about" className="text-gray-600 hover:text-black text-sm">about</Link>
        </nav>
        
        <div className="text-center mb-4">
          <p className="text-black text-xl font-bold">caught: {clicks}/3</p>
          <p className="text-gray-600 text-sm mt-1">attempts left: {attemptsLeft}/30</p>
        </div>

        <div className={`mb-4 ${shakeIt ? 'shake' : ''}`}>
          <p className="text-black text-base px-4 py-2">
            {msg}
          </p>
        </div>

        <div 
          ref={containerRef}
          onClick={handleMiss}
          className="relative w-full max-w-2xl h-[450px] bg-gray-50 rounded-lg border-2 border-gray-400 shadow-sm overflow-hidden cursor-crosshair"
        >
          
          {gameState === 'playing' ? (
            <button
              ref={btnRef}
              onClick={(e) => {
                e.stopPropagation()
                handleClick()
              }}
              style={{
                position: 'absolute',
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                width: `${size}px`,
                height: `${size}px`,
                transition: 'all 0.15s ease-out'
              }}
              className="bg-black text-white font-bold rounded-lg shadow-md flex items-center justify-center text-sm font-['Courier_New'] border border-gray-600 cursor-pointer z-10"
            >
              <span className="select-none px-3 py-2">
                click me
              </span>
            </button>
          ) : gameState === 'win' ? (
            <div className={`flex flex-col items-center justify-center h-full ${bounceIt ? 'bounce' : ''}`}>
              <div className="text-center p-6">
                <div className="text-4xl mb-2">(◕‿◕✿)</div>
                <h2 className="text-2xl font-bold text-black mb-2">you win!</h2>
                <p className="text-gray-700 mb-4">caught the button {clicks} times</p>
                <p className="text-gray-500 text-sm mb-4">attempts used: {30 - attemptsLeft}</p>
                <button
                  onClick={resetGame}
                  className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition text-sm cursor-pointer"
                >
                  play again
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="text-center p-6">
                <div className="text-4xl mb-2">(｡•́︿•̀｡)</div>
                <h2 className="text-2xl font-bold text-black mb-2">you lose</h2>
                <p className="text-gray-700 mb-4">only caught it {clicks} times</p>
                <button
                  onClick={resetGame}
                  className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition text-sm cursor-pointer"
                >
                  try again
                </button>
              </div>
            </div>
          )}
        </div>

        {gameState === 'playing' && (
          <div className="mt-5 w-48 bg-gray-200 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-black h-full transition-all duration-300 rounded-full"
              style={{ width: `${(clicks / 3) * 100}%` }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
