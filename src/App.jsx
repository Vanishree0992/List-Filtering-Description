import React, { useState, useMemo } from 'react'

export default function App() {
  const [query, setQuery] = useState('')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const sampleNames = [
    'Olivia','Liam','Emma','Noah','Ava','Oliver','Sophia','Elijah','Isabella','Lucas',
    'Mia','Mason','Charlotte','Logan','Amelia','James','Harper','Aiden','Evelyn','Ethan',
    'Abigail','Benjamin','Emily','Jacob','Ella','Michael','Elizabeth','Daniel','Sofia','Henry','Avery'
  ]

  // generate list once
  const items = useMemo(() => {
    return Array.from({ length: 600 }, (_, i) => ({
      id: i + 1,
      name: `${sampleNames[i % sampleNames.length]} ${Math.floor(i / sampleNames.length) + 1}`,
      favorite: i % 11 === 0 // about 9% favorites
    }))
  }, [])

  // memoize filtering
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q && !onlyFavorites) return items
    return items.filter(item => {
      const matches = item.name.toLowerCase().includes(q)
      return matches && (!onlyFavorites || item.favorite)
    })
  }, [items, query, onlyFavorites])

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">List Filtering</h1>
            <p className="text-sm text-gray-600">
              Demo using <code className="bg-gray-100 px-1 rounded">useMemo</code> for performance.
            </p>
          </div>
          <div className="text-sm text-gray-600">
            Showing <span className="font-medium">{filtered.length}</span> / {items.length}
          </div>
        </header>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex gap-3 mb-4 items-center">
            <input
              aria-label="Search list"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search names..."
              className="flex-1 border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-sky-300"
            />
            <button
              onClick={() => setQuery('')}
              className="px-3 py-2 bg-sky-600 text-white rounded hover:bg-sky-700 transition"
            >
              Clear
            </button>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={onlyFavorites}
                onChange={e => setOnlyFavorites(e.target.checked)}
              />
              <span>Favorites only</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-gray-500 col-span-full">
                No results — try a different search.
              </div>
            ) : (
              filtered.map(item => (
                <article
                  key={item.id}
                  className="p-3 border rounded hover:shadow-lg transition transform hover:-translate-y-1 bg-white flex items-center justify-between"
                >
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-xs text-gray-500">ID: {item.id}</div>
                  </div>
                  <div className="text-xl" aria-hidden>
                    {item.favorite ? '⭐' : '☆'}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>

        <footer className="mt-6 text-xs text-gray-500 text-center">
          List is generated once, filtered with <code className="bg-gray-100 px-1 rounded">useMemo</code>.
        </footer>
      </div>
    </div>
  )
}
