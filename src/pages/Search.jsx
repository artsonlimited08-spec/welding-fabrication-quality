import React from 'react'
import { Search, X, ChevronRight, Filter } from 'lucide-react'
import { searchIndex, categories, searchIndexByQuery } from '../data/searchIndex'

export default function SearchPage() {
  const [query, setQuery] = React.useState('')
  const [category, setCategory] = React.useState('All')
  const [results, setResults] = React.useState(searchIndex)
  const [showFilters, setShowFilters] = React.useState(false)
  const [focused, setFocused] = React.useState(false)

  React.useEffect(() => {
    const filtered = searchIndexByQuery(query, category)
    setResults(filtered)
  }, [query, category])

  const clearSearch = () => {
    setQuery('')
    setCategory('All')
  }

  if (!query && category === 'All') {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Search className="w-5 h-5 text-blue-600" />
          <h1 className="text-2xl font-bold text-slate-900">Search Codes &amp; Standards</h1>
        </div>

        <div className="card mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search codes, standards, materials, NDT methods, calculators..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              className="w-full pl-12 pr-4 py-4 text-lg bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Browse by Category</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {categories.filter(c => c !== 'All').map((cat) => (
              <a
                key={cat}
                href={`/search?category=${encodeURIComponent(cat)}`}
                className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-left hover:bg-blue-50 hover:border-blue-200 transition-colors"
              >
                <h3 className="font-medium text-slate-900 mb-1">{cat}</h3>
                <p className="text-xs text-slate-500">
                  {searchIndex.filter(i => i.category === cat).length} items
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Search className="w-5 h-5 text-blue-600" />
        <h1 className="text-2xl font-bold text-slate-900">Search Results</h1>
      </div>

      <div className="card mb-6">
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search codes, standards, materials, NDT methods, calculators..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full pl-12 pr-4 py-3 text-lg bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            autoFocus
          />
          {query && (
            <button
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="pl-10 pr-8 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <span className="text-sm text-slate-500 ml-auto">
            {results.length} result{results.length !== 1 ? 's' : ''} found
          </span>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="card text-center py-12">
          <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h2 className="text-lg font-medium text-slate-900 mb-2">No results found</h2>
          <p className="text-slate-500">
            Try a different search term or clear the category filter.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {results.map((item) => (
            <a
              key={item.id}
              href={`${item.url}#${item.section}`}
              className="card block hover:bg-blue-50 hover:border-blue-200 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <ChevronRight className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-slate-900 truncate">{item.title}</h3>
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-2">{item.description}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.keywords.slice(0, 5).map((kw) => (
                      <span key={kw} className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {kw}
                      </span>
                    ))}
                    {item.keywords.length > 5 && (
                      <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        +{item.keywords.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}