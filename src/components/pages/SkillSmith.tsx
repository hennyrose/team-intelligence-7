import { Target, BookOpen, Clock, Award } from 'lucide-react'

export default function SkillSmith() {
  const learningPaths = [
    {
      title: 'Frontend Developer',
      progress: 67,
      modules: 12,
      completed: 8,
      timeLeft: '15 годин',
      icon: Target,
      color: 'text-blue-400'
    },
    {
      title: 'Product Manager',
      progress: 34,
      modules: 10,
      completed: 3,
      timeLeft: '25 годин',
      icon: BookOpen,
      color: 'text-green-400'
    }
  ]

  const nextModules = [
    {
      title: 'React Performance Optimization',
      duration: '25 хвилин',
      difficulty: 'Середній',
      path: 'Frontend Developer'
    },
    {
      title: 'User Story Mapping',
      duration: '30 хвилин',
      difficulty: 'Початковий',
      path: 'Product Manager'
    }
  ]

  const achievements = [
    { name: 'Перший крок', description: 'Завершено перший модуль', earned: true },
    { name: 'Марафонець', description: 'Завершено 5 модулів підряд', earned: true },
    { name: 'Експерт', description: 'Завершено весь шлях навчання', earned: false }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative">
      <div className="absolute inset-0 bg-gradient-radial from-purple-500/20 via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            SkillSmith
          </h1>
          <p className="text-xl text-gray-300">
            Персоналізовані програми розвитку для вашої команди
          </p>
        </div>

        {/* Learning Paths */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Ваші шляхи навчання
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {learningPaths.map((path, index) => {
              const Icon = path.icon
              return (
                <div
                  key={index}
                  className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:bg-gray-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{path.title}</h3>
                      <p className="text-sm text-gray-400">
                        {path.completed} з {path.modules} модулів
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-300">Прогрес</span>
                      <span className="text-sm font-semibold text-purple-400">{path.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                        style={{ width: `${path.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{path.timeLeft} залишилось</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Next Modules */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">
            Наступні модулі
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {nextModules.map((module, index) => (
              <div
                key={index}
                className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-6 hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-white flex-1">{module.title}</h3>
                  <span className="px-3 py-1 bg-purple-600 text-white text-xs rounded-full">
                    {module.difficulty}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-4">{module.path}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock size={16} />
                    <span>{module.duration}</span>
                  </div>
                  <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Розпочати
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">
            Досягнення
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`bg-gray-800/30 backdrop-blur-sm border rounded-lg p-6 transition-colors ${
                  achievement.earned
                    ? 'border-yellow-500 hover:bg-gray-800/50'
                    : 'border-gray-700 opacity-50'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      achievement.earned ? 'bg-yellow-500' : 'bg-gray-700'
                    }`}
                  >
                    <Award size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{achievement.name}</h3>
                    {achievement.earned && (
                      <span className="text-xs text-yellow-400">Отримано</span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
