import { Lightbulb, Plus, Trash2 } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Idea {
  id: number
  title: string
  confidence: number
  status: string
  date: string
  tags: string[]
}

const STORAGE_KEY = 'teamMemoryIdeas'

const loadIdeasFromStorage = (): Idea[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Error loading ideas from localStorage:', error)
  }
  return []
}

const saveIdeasToStorage = (ideas: Idea[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas))
  } catch (error) {
    console.error('Error saving ideas to localStorage:', error)
  }
}

export default function TeamMemory() {
  const defaultIdeas: Idea[] = [
    {
      id: 1,
      title: 'Впровадити темний режим для доступності',
      confidence: 89,
      status: 'варто розробити',
      date: '2 дні тому',
      tags: ['UI/UX', 'доступність']
    },
    {
      id: 2,
      title: 'Розглянути GraphQL для API запитів',
      confidence: 68,
      status: 'потребує перегляду',
      date: '5 днів тому',
      tags: ['backend', 'API']
    },
    {
      id: 3,
      title: 'Додати автоматичне резервне копіювання',
      confidence: 92,
      status: 'варто розробити',
      date: '1 тиждень тому',
      tags: ['безпека', 'інфраструктура']
    },
    {
      id: 4,
      title: 'Інтеграція з календарем для планування',
      confidence: 75,
      status: 'в процесі',
      date: '3 дні тому',
      tags: ['інтеграція', 'продуктивність']
    }
  ]

  const [ideas, setIdeas] = useState<Idea[]>(() => {
    const stored = loadIdeasFromStorage()
    return stored.length > 0 ? stored : defaultIdeas
  })
  const [newIdea, setNewIdea] = useState('')
  const [newRelevance, setNewRelevance] = useState(75)
  const [newTags, setNewTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')

  // Save ideas to localStorage whenever they change
  useEffect(() => {
    saveIdeasToStorage(ideas)
  }, [ideas])

  const handleAddIdea = () => {
    if (newIdea.trim()) {
      const idea: Idea = {
        id: Date.now(),
        title: newIdea,
        confidence: newRelevance,
        status: 'потребує перегляду',
        date: 'щойно',
        tags: newTags
      }
      setIdeas([idea, ...ideas])
      setNewIdea('')
      setNewRelevance(75)
      setNewTags([])
      setTagInput('')
    }
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !newTags.includes(tagInput.trim())) {
      setNewTags([...newTags, tagInput.trim()])
      setTagInput('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setNewTags(newTags.filter(tag => tag !== tagToRemove))
  }

  const handleDeleteIdea = (id: number) => {
    setIdeas(ideas.filter(idea => idea.id !== id))
  }

  const getStatusColor = (status: string) => {
    if (status === 'варто розробити') return 'bg-green-600'
    if (status === 'в процесі') return 'bg-blue-600'
    return 'bg-gray-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative">
      <div className="absolute inset-0 bg-gradient-radial from-purple-500/20 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Team Memory
          </h1>
          <p className="text-xl text-gray-300">
            Зберігайте та відстежуйте ідеї вашої команди
          </p>
        </div>

        {/* Add Idea Section */}
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <Lightbulb size={20} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white">
              Додати нову ідею
            </h3>
          </div>
          <div className="space-y-4">
            <div className="flex gap-3">
              <input
                type="text"
                value={newIdea}
                onChange={(e) => setNewIdea(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddIdea()}
                placeholder="Опишіть вашу ідею..."
                className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button
                onClick={handleAddIdea}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <Plus size={20} />
                Додати
              </button>
            </div>

            {/* Relevance Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-300">
                  Релевантність
                </label>
                <span className="text-lg font-bold text-purple-400">
                  {newRelevance}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={newRelevance}
                onChange={(e) => setNewRelevance(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-600"
                style={{
                  background: `linear-gradient(to right, #9333ea 0%, #9333ea ${newRelevance}%, #374151 ${newRelevance}%, #374151 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            {/* Tags Section */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">
                Теги
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddTag()
                    }
                  }}
                  placeholder="Додати тег..."
                  className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <button
                  onClick={handleAddTag}
                  className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Додати
                </button>
              </div>
              {/* Display Tags */}
              {newTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {newTags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-red-300 transition-colors"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ideas.map((idea) => (
            <div
              key={idea.id}
              className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:bg-gray-750 transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex-1 pr-4">
                  {idea.title}
                </h3>
                <button
                  onClick={() => handleDeleteIdea(idea.id)}
                  className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(idea.status)}`}>
                      {idea.status}
                    </span>
                    <span className="text-sm text-gray-400">
                      {idea.date}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-white">
                      {idea.confidence}%
                    </div>
                    <div className="text-xs text-gray-400">
                      релевантність
                    </div>
                  </div>
                </div>

                {/* Tags */}
                {idea.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {idea.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="inline-block bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {ideas.length === 0 && (
          <div className="text-center py-12">
            <Lightbulb size={48} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">
              Поки що немає ідей. Додайте свою першу ідею!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
