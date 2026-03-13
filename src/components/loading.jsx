import { useState, useEffect } from 'react'

export default function Loading() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 6000)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <svg
          aria-hidden="true"
          className="w-10 h-10 animate-spin text-gray-300 fill-blue-600"
          viewBox="0 0 100 101"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* círculo fondo */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="currentColor"
            strokeWidth="10"
            fill="none"
          />

          {/* arco que gira */}
          <path
            d="M50 5
               a45 45 0 0 1 45 45"
            stroke="currentFill"
            strokeWidth="10"
            fill="none"
          />
        </svg>
      </div>
    )
  }

  return <div className="content">Content Loaded</div>
}