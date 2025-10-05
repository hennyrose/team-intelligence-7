import { useState, useEffect } from 'react'
import { Search, ExternalLink, Clock, Trash2 } from 'lucide-react'

interface SearchResult {
  page_title: string
  url: string
  text_chunk: string
  score: number
}

interface SearchResponse {
  results: SearchResult[]
}

interface SearchHistoryItem {
  query: string
  timestamp: number
  results: SearchResult[]
}

const LAST_SEARCH_KEY = 'knowledgeBaseLastSearch'

export default function KnowledgeBase() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([])
  const [showHistory, setShowHistory] = useState(false)
  const [lastSearchQuery, setLastSearchQuery] = useState('')

  const popularQueries = [
    {
      question: "Яка наша стратегія ціноутворення для корпоративних клієнтів?",
      confidence: 87
    },
    {
      question: "Як ми забезпечуємо відповідність вимогам конфіденційності даних?",
      confidence: 92
    }
  ]

  // Функції для роботи з історією
  const saveToHistory = (query: string, results: SearchResult[]) => {
    const historyItem: SearchHistoryItem = {
      query,
      timestamp: Date.now(),
      results
    }
    
    const updatedHistory = [historyItem, ...searchHistory].slice(0, 10) // Зберігаємо тільки останні 10 запитів
    setSearchHistory(updatedHistory)
    localStorage.setItem('knowledgeBaseHistory', JSON.stringify(updatedHistory))
  }

  const saveLastSearch = (query: string, results: SearchResult[]) => {
    const lastSearch = {
      query,
      results,
      timestamp: Date.now()
    }
    localStorage.setItem(LAST_SEARCH_KEY, JSON.stringify(lastSearch))
    setLastSearchQuery(query)
  }

  const loadHistory = () => {
    const saved = localStorage.getItem('knowledgeBaseHistory')
    if (saved) {
      try {
        const history = JSON.parse(saved)
        // Фільтруємо запити старші 30 хвилин
        const thirtyMinutesAgo = Date.now() - (30 * 60 * 1000)
        const filteredHistory = history.filter((item: SearchHistoryItem) => item.timestamp > thirtyMinutesAgo)
        setSearchHistory(filteredHistory)
        
        // Оновлюємо localStorage якщо щось було видалено
        if (filteredHistory.length !== history.length) {
          localStorage.setItem('knowledgeBaseHistory', JSON.stringify(filteredHistory))
        }
      } catch (error) {
        console.error('Error loading search history:', error)
      }
    }
  }

  const clearHistory = () => {
    setSearchHistory([])
    localStorage.removeItem('knowledgeBaseHistory')
  }

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / (1000 * 60))
    
    if (minutes < 1) return 'щойно'
    if (minutes < 60) return `${minutes} хв тому`
    
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours} год тому`
    
    const days = Math.floor(hours / 24)
    return `${days} дн тому`
  }

  // Завантажуємо історію та останній пошук при монтуванні компонента
  useEffect(() => {
    loadHistory()
    
    // Завантажуємо останній пошук
    const storedLastSearch = localStorage.getItem(LAST_SEARCH_KEY)
    if (storedLastSearch) {
      try {
        const lastSearch = JSON.parse(storedLastSearch)
        setLastSearchQuery(lastSearch.query)
        setSearchResults(lastSearch.results)
      } catch (error) {
        console.error('Error loading last search:', error)
      }
    }
  }, [])

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    console.log('Starting search with query:', searchQuery)
    setIsLoading(true)
    setError(null)
    setSearchResults([])

    try {
      // Try local proxy first, then fallback to direct URL
      let response
      try {
        console.log('Trying proxy request to /api/v1/search')
        response = await fetch('/api/v1/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            question: searchQuery,
            top_k: 1
          })
        })
        console.log('Proxy response status:', response.status)
      } catch (proxyError) {
        console.log('Proxy failed, trying direct URL:', proxyError)
        // Fallback to direct URL if proxy fails
        response = await fetch('https://team-intelligence-agent.vercel.app/api/v1/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            question: searchQuery,
            top_k: 1
          })
        })
        console.log('Direct response status:', response.status)
      }

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Response not OK:', response.status, errorText)
        throw new Error(`Помилка при пошуку: ${response.status}`)
      }

      const data: SearchResponse = await response.json()
      console.log('Received data:', data)
      
      if (data.results && data.results.length > 0) {
        // Фільтруємо корисні результати
        const usefulResults = filterUsefulResults(data.results)
        
        if (usefulResults.length > 0) {
          console.log('Setting useful search results:', usefulResults)
          setSearchResults(usefulResults)
          saveToHistory(searchQuery, usefulResults) // Зберігаємо в історію тільки корисні результати
          saveLastSearch(searchQuery, usefulResults) // Зберігаємо як останній пошук
          setSearchQuery('') // Очистити інпут після успішного пошуку
        } else {
          console.log('No useful results found after filtering')
          setError('Недостатньо даних для відповіді на це запитання')
          setSearchResults([]) // Очистити попередні результати
          setSearchQuery('') // Очистити інпут при недостатності даних
        }
      } else {
        console.log('No results found in response')
        setError('Недостатньо даних для відповіді на це запитання')
        setSearchResults([]) // Очистити попередні результати
        setSearchQuery('') // Очистити інпут при недостатності даних
      }
    } catch (err) {
      console.error('Search error:', err)
      setError(`Не вдалося виконати пошук: ${err instanceof Error ? err.message : 'Невідома помилка'}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const formatConfidence = (score: number) => {
    return Math.round(score * 100)
  }

  // Функція для фільтрації корисних результатів
  const filterUsefulResults = (results: SearchResult[]) => {
    return results.filter(result => {
      // Виключаємо результати з "Untitled" та порожнім або некорисним текстом
      if (result.page_title === "Untitled") return false
      if (!result.text_chunk || result.text_chunk.trim() === "" || result.text_chunk.trim() === ".") return false
      return true
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative">
      <div className="absolute inset-0 bg-gradient-radial from-purple-500/20 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            База знань Q&A
          </h1>
          <p className="text-xl text-gray-300">
            Пошук інформації з впевненістю та посиланнями на джерела
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Запитайте що завгодно про вашу команду та процеси..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-4 pr-16 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={isLoading}
            />
            <button 
              onClick={handleSearch}
              disabled={isLoading || !searchQuery.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white p-2 rounded-lg transition-colors"
            >
              <Search size={20} />
            </button>
          </div>
          {isLoading && (
            <div className="mt-4 text-center text-gray-400">
              Пошук...
            </div>
          )}
          {error && (
            <div className="mt-4 text-center text-red-400">
              {error}
            </div>
          )}
        </div>

        {/* Search History */}
        {searchHistory.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Clock size={20} />
                Історія запитів
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {showHistory ? 'Приховати' : 'Показати'}
                </button>
                <button
                  onClick={clearHistory}
                  className="text-red-400 hover:text-red-300 text-sm transition-colors flex items-center gap-1"
                >
                  <Trash2 size={14} />
                  Очистити
                </button>
              </div>
            </div>
            
            {showHistory && (
              <div className="space-y-3">
                {searchHistory.map((item, index) => (
                  <div 
                    key={index}
                    className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:bg-gray-750 transition-colors cursor-pointer"
                    onClick={() => {
                      setSearchQuery(item.query)
                      setSearchResults(item.results)
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-white font-medium mb-1">
                          {item.query}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          Знайдено {item.results.length} результатів
                        </p>
                      </div>
                      <div className="text-gray-500 text-sm ml-4">
                        {formatTimeAgo(item.timestamp)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-12">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">
                Результати пошуку
              </h2>
              {lastSearchQuery && (
                <p className="text-gray-400 text-sm">
                  Запит: <span className="text-purple-400 font-medium">"{lastSearchQuery}"</span>
                </p>
              )}
            </div>
            
            <div className="space-y-4">
              {searchResults.map((result, index) => (
                <div 
                  key={index}
                  className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:bg-gray-750 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-white font-semibold text-lg flex-1">
                      {result.page_title}
                    </h3>
                    <a 
                      href={result.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-4 text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm">Відкрити</span>
                    </a>
                  </div>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {result.text_chunk}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-blue-300 text-sm">
                      Впевненість: {formatConfidence(result.score)}%
                    </div>
                    <div className="text-gray-500 text-sm">
                      Score: {result.score.toFixed(3)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Popular Queries */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">
            Популярні запити
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {popularQueries.map((query, index) => (
              <div 
                key={index}
                className="bg-purple-600 border border-purple-500 rounded-lg p-6 hover:bg-purple-700 transition-colors cursor-pointer"
                onClick={() => {
                  setSearchQuery(query.question)
                }}
              >
                <h3 className="text-white font-medium mb-3 text-lg">
                  {query.question}
                </h3>
                <div className="text-white text-sm opacity-80">
                  Впевненість: {query.confidence}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
