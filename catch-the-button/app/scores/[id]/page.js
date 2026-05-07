'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function ScoreDetail() {
  const params = useParams()
  const id = parseInt(params.id)
  const [score, setScore] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('gameScores')
    if (saved) {
      const scores = JSON.parse(saved)
      if (scores[id]) {
        setScore(scores[id])
      }
    }
  }, [id])

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        
        <nav className="flex gap-8 mb-12">
          <Link href="/" className="text-gray-600 hover:text-black">home</Link>
          <Link href="/game" className="text-gray-600 hover:text-black">game</Link>
          <Link href="/scores" className="text-gray-600 hover:text-black">scores</Link>
          <Link href="/about" className="text-gray-600 hover:text-black">about</Link>
        </nav>

        <div className="text-center max-w-md w-full">
          <h1 className="text-2xl font-bold text-black mb-6">score details</h1>
          
          {score ? (
            <div className="border border-gray-300 rounded-lg p-6">
              <p className="text-gray-700 mb-3">
                <span className="font-bold">attempts:</span> {score.attempts}
              </p>
              <p className="text-gray-700">
                <span className="font-bold">date:</span> {new Date(score.date).toLocaleString()}
              </p>
            </div>
          ) : (
            <p className="text-gray-500">score not found</p>
          )}
          
          <div className="mt-6">
            <Link href="/scores" className="text-black underline text-sm">
              back to scores
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
