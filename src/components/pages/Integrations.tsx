import { useState, useEffect } from 'react'
// import { FileText, MessageSquare, Calendar } from 'lucide-react'

const NOTION_CONNECTION_KEY = 'notionConnectionStatus'

interface Integration {
  id: string
  name: string
  icon: React.ReactNode
  status: 'connected' | 'pending' | 'available'
  statusText: string
  description?: string
  data?: {
    value: string
    label: string
  }
  lastSync?: string
  actions: {
    primary: {
      text: string
      onClick: () => void
    }
    secondary?: {
      text: string
      onClick: () => void
    }
  }
}

export default function Integrations() {
  const [notionApiKey, setNotionApiKey] = useState('')
  const [isNotionConnected, setIsNotionConnected] = useState(false)

  // Завантажуємо стан підключення при монтуванні
  useEffect(() => {
    const savedStatus = localStorage.getItem(NOTION_CONNECTION_KEY)
    if (savedStatus === 'connected') {
      setIsNotionConnected(true)
    }
  }, [])

  const handleConnectNotion = () => {
    if (notionApiKey.trim()) {
      // Зберігаємо стан підключення
      setIsNotionConnected(true)
      localStorage.setItem(NOTION_CONNECTION_KEY, 'connected')
      // Очищуємо інпут після підключення
      setNotionApiKey('')
      // Повідомлення про успіх
      alert('Notion успішно підключено!')
    } else {
      alert('Будь ласка, введіть API ключ')
    }
  }

  const handleDisconnectNotion = () => {
    if (confirm('Ви впевнені, що хочете відключити Notion?')) {
      setIsNotionConnected(false)
      localStorage.removeItem(NOTION_CONNECTION_KEY)
      alert('Notion відключено')
    }
  }

  const integrations: Integration[] = [
    {
      id: 'notion',
      name: 'Notion',
      icon: <span className="text-2xl">📝</span>,
      status: isNotionConnected ? 'connected' : 'available',
      statusText: isNotionConnected ? 'Підключено' : 'Не підключено',
      ...(isNotionConnected && {
        data: {
          value: '247',
          label: 'документів'
        }
      }),
      actions: isNotionConnected ? {
        primary: {
          text: 'Синхронізувати',
          onClick: () => console.log('Sync Notion')
        },
        secondary: {
          text: 'Налаштування',
          onClick: handleDisconnectNotion
        }
      } : {
        primary: {
          text: 'Підключити',
          onClick: () => {
            const apiSection = document.getElementById('api-settings')
            const apiInput = document.getElementById('notion-api-input') as HTMLInputElement
            apiSection?.scrollIntoView({ behavior: 'smooth' })
            // Фокус на інпут після скролу
            setTimeout(() => {
              apiInput?.focus()
            }, 500)
          }
        }
      }
    },
    {
      id: 'slack',
      name: 'Slack',
      icon: <span className="text-2xl">💬</span>,
      status: 'available',
      statusText: 'Не Доступно',
      description: 'Аналізуйте командні розмови та витягайте корисні інсайти',
      actions: {
        primary: {
          text: 'Не Доступно',
          onClick: () => console.log('Slack not available')
        }
      }
    },
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      icon: <span className="text-2xl">📅</span>,
      status: 'available',
      statusText: 'Не Доступно',
      description: 'Резервуйте слоти для навчання та отримуйте нагадування',
      actions: {
        primary: {
          text: 'Не Доступно',
          onClick: () => console.log('Google Calendar not available')
        }
      }
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative">
      <div className="absolute inset-0 bg-gradient-radial from-purple-500/20 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Інтеграції
          </h1>
          <p className="text-xl text-gray-300">
            Підключіть платформи для збору інформації
          </p>
        </div>

        {/* Integration Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {integrations.map((integration) => (
            <div 
              key={integration.id}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-5 relative overflow-hidden min-h-[200px] flex flex-col hover:bg-gray-800/70 transition-colors"
            >
              {/* Status indicator - vertical colored border */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                integration.status === 'connected' ? 'bg-pink-500' :
                integration.statusText === 'Не Доступно' ? 'bg-gray-500' :
                'bg-gray-400'
              }`} />

              {/* Icon */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center text-white">
                  {integration.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-1">{integration.name}</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white ${
                    integration.status === 'connected' ? 'bg-pink-500' :
                    integration.statusText === 'Не Доступно' ? 'bg-gray-600' :
                    integration.statusText === 'Не підключено' ? 'bg-gray-600' :
                    'bg-gray-500'
                  }`}>
                    {integration.statusText}
                  </span>
                </div>
              </div>

              {/* Description */}
              {integration.description && (
                <p className="text-white text-sm mb-2 leading-relaxed flex-grow">
                  {integration.description}
                </p>
              )}

              {/* Data display */}
              {integration.data && (
                <div className="mb-2">
                  <div className="text-2xl font-bold text-white mb-1">{integration.data.value}</div>
                  <div className="text-gray-400 text-sm">{integration.data.label}</div>
                </div>
              )}

              {/* Last sync */}
              {integration.lastSync && (
                <div className="mb-2">
                  <div className="text-base font-semibold text-white mb-1">{integration.lastSync}</div>
                  <div className="text-gray-400 text-sm">остання синхронізація</div>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex gap-2 mt-auto">
                {integration.actions.secondary && (
                  <button
                    onClick={() => integration.actions.secondary?.onClick()}
                    className="px-3 py-2 rounded-lg text-white font-medium bg-gray-700 hover:bg-gray-600 transition-colors text-sm"
                  >
                    {integration.actions.secondary.text}
                  </button>
                )}
                <button
                  onClick={() => integration.actions.primary.onClick()}
                  className={`flex-1 px-3 py-2 rounded-lg text-white font-medium transition-colors text-sm ${
                    integration.actions.primary.text === 'Синхронізувати' ? 'bg-gray-700 hover:bg-gray-600' :
                    integration.actions.primary.text === 'Не Доступно' ? 'bg-gray-600 cursor-not-allowed' :
                    integration.actions.primary.text === 'Підключити' ? 'bg-gray-700 hover:bg-gray-600' :
                    'bg-teal-500 hover:bg-teal-600'
                  }`}
                >
                  {integration.actions.primary.text}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* API Configuration Section */}
        <div id="api-settings" className="mt-12 max-w-4xl mx-auto">
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              Налаштування API
            </h2>

            {/* Notion API Key */}
            <div className="mb-8">
              <label className="block text-white text-base font-medium mb-3">
                Notion API Key
              </label>
              <input
                id="notion-api-input"
                type="text"
                value={notionApiKey}
                onChange={(e) => setNotionApiKey(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleConnectNotion()}
                placeholder="Введіть ваш Notion API ключ"
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleConnectNotion}
                className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Підключити
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
