import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        
        <nav className="flex gap-8 mb-12">
          <Link href="/" className="text-black font-bold underline">home</Link>
          <Link href="/game" className="text-gray-600 hover:text-black">game</Link>
          <Link href="/scores" className="text-gray-600 hover:text-black">scores</Link>
          <Link href="/about" className="text-gray-600 hover:text-black">about</Link>
        </nav>

        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold text-black mb-4">catch the button</h1>
          <p className="text-gray-700 mb-6">a game of patience and reflexes</p>
          <Link 
            href="/game" 
            className="inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition"
          >
            play now
          </Link>
        </div>
      </div>
    </div>
  )
}
