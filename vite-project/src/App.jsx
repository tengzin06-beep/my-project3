import React, { useEffect, useState } from 'react'

function App() {
  const [smartphones, setSmartphones] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedPhone, setSelectedPhone] = useState(null)
  useEffect(() => {
    const fetchSmartphones = async () => {
      try {
        const res = await fetch(
          'https://dummyjson.com/products/category/smartphones?select=thumbnail,title'
        )

        if (!res.ok) {
          throw new Error('Failed to fetch smartphones')
        }

        const data = await res.json()
        setSmartphones(data.products)

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchSmartphones()
  }, [])

  return (
    <div className="min-h-screen bg-white p-5">
      <div className="mx-auto max-w-5xl border border-gray-300 p-6 shadow-md">
        <h1 className="mb-6 text-center text-3xl font-bold text-red-600">
          Smartphones
        </h1>
        {loading && (
          <p className="text-center text-gray-500">
            Loading smartphones...
          </p>
        )}
        {error && (
          <p className="text-center text-red-500">
            {error}
          </p>
        )}
        {!loading && !error && (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

            {smartphones.map((phone) => (
              <div
                key={phone.id}
                onClick={() => setSelectedPhone(phone)}
                className="flex h-40 cursor-pointer items-center justify-center rounded-xl border border-gray-200 bg-white p-2 shadow-sm transition duration-300 hover:scale-105 hover:border-red-400 hover:shadow-lg"
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded-lg bg-gray-100 p-2">
                  <img
                    src={phone.thumbnail}
                    alt={phone.title}
                    className="h-24 w-24 object-contain"
                  />

                  <p className="mt-2 text-center text-sm font-semibold">
                    {phone.title}
                  </p>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
      {selectedPhone && (
        <div
          onClick={() => setSelectedPhone(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg animate-[zoomIn_0.3s_ease-out] rounded-2xl bg-white p-6 shadow-2xl"
          >

            {/* Close Button */}
            <button
              onClick={() => setSelectedPhone(null)}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-500 text-xl text-white transition hover:bg-red-700"
            >
              ×
            </button>
            <div className="flex h-80 items-center justify-center rounded-xl bg-gray-100 p-4">
              <img
                src={selectedPhone.thumbnail}
                alt={selectedPhone.title}
                className="h-full w-full object-contain"
              />
            </div>
            <h2 className="mt-5 text-center text-xl font-bold text-gray-800">
              {selectedPhone.title}
            </h2>

          </div>
        </div>
      )}
      <style>
        {`
          @keyframes zoomIn {
            from {
              opacity: 0;
              transform: scale(0.7);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>

    </div>
  )
}

export default App