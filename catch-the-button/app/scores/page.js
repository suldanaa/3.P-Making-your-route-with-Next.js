'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function ScoresList() {
  const [scores, setScores] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('gameScores')
    if (saved) {
      setScores(JSON.parse(saved))
    }
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        
        <nav className="flex gap-8 mb-12">
          <Link href="/" className="text-gray-600 hover:text-black">home</Link>
          <Link href="/game" className="text-gray-600 hover:text-black">game</Link>
          <Link href="/scores" className="text-black font-bold underline">scores</Link>
          <Link href="/about" className="text-gray-600 hover:text-black">about</Link>
        </nav>

        <div className="text-center max-w-md w-full">
          <h1 className="text-2xl font-bold text-black mb-6">recent scores</h1>
          
          {scores.length === 0 ? (
            <p className="text-gray-500">no scores yet. play the game!</p>
          ) : (
            <div className="space-y-2">
              {scores.map((score, idx) => (
                <div key={idx} className="border border-gray-200 rounded p-3 flex justify-between">
                  <span className="text-gray-700">{score.attempts} attempts</span>
                  <span className="text-gray-500 text-sm">
                    {new Date(score.date).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
          
          <div className="mt-6">
            <Link href="/game" className="inline-block bg-black text-white px-4 py-2 rounded-md text-sm">
              play again
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
