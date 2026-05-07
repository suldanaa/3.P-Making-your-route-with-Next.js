import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        
        <nav className="flex gap-8 mb-12">
          <Link href="/" className="text-gray-600 hover:text-black">home</Link>
          <Link href="/game" className="text-gray-600 hover:text-black">game</Link>
          <Link href="/scores" className="text-gray-600 hover:text-black">scores</Link>
          <Link href="/about" className="text-black font-bold underline">about</Link>
        </nav>

        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-black mb-4">how to play</h1>
          <p className="text-gray-700 mb-3">click the button. it runs away.</p>
          <p className="text-gray-700 mb-3">catch it 30 times to win.</p>
          <p className="text-gray-700 mb-6">gets smaller the closer you get.</p>
          <Link 
            href="/game" 
            className="inline-block bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition text-sm"
          >
            try it
          </Link>
        </div>
      </div>
    </div>
  )
}
