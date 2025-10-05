import { Brain, TrendingUp, Activity, Lightbulb } from 'lucide-react'

export default function Dashboard() {
  const metrics = [
    { icon: Brain, value: '89%', label: 'Здоров\'я знань', trend: '+3%', trendUp: true },
    { icon: Activity, value: '34', label: 'Запитів сьогодні', trend: '0%', trendUp: null },
    { icon: TrendingUp, value: '67%', label: 'Прогрес навчання', trend: '+5%', trendUp: true },
    { icon: Lightbulb, value: '12', label: 'Ідей зафіксовано', trend: '-2', trendUp: false },
  ]

  const recentActivity = [
    { time: '2 хв', text: 'Відповідь на стратегію ціноутворення з впевненістю 91%' },
    { time: '15 хв', text: 'Додано нову ідею: GraphQL для API запитів' },
    { time: '1 год', text: 'Синхронізовано документи Notion (247 документів)' },
  ]

  const aiSuggestions = [
    'Переглянути документи про конфіденційність для онбордингу',
    'Продовжити навчання: оптимізація продуктивності React',
    'Розглянути інтеграцію Slack для сповіщень',
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative">
      <div className="absolute inset-0 bg-gradient-radial from-purple-500/20 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Панель керування
          </h1>
          <p className="text-xl text-gray-300">
            Огляд активності та метрик вашої команди
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <div 
                key={index}
                className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                    <Icon size={20} className="text-white" />
                  </div>
                  {metric.trendUp !== null && (
                    <span className={`text-sm font-medium ${
                      metric.trendUp ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {metric.trend}
                    </span>
                  )}
                </div>
                <div className="text-3xl font-bold text-white mb-1">
                  {metric.value}
                </div>
                <div className="text-sm text-gray-400">
                  {metric.label}
                </div>
              </div>
            )
          })}
        </div>

        {/* Activity and Suggestions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Recent Activity */}
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-6">
              Остання активність
            </h3>
            <ul className="space-y-4">
              {recentActivity.map((activity, index) => (
                <li key={index} className="flex items-start gap-3 text-gray-300">
                  <span className="text-purple-400 font-medium min-w-[60px]">
                    {activity.time}
                  </span>
                  <span className="text-sm leading-relaxed">
                    {activity.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Suggestions */}
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-white mb-6">
              AI Рекомендації
            </h3>
            <ul className="space-y-4">
              {aiSuggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm text-gray-300 leading-relaxed">
                    {suggestion}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
