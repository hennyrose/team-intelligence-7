import { useNavigate } from 'react-router-dom'

export function HeroSection() {
  const navigate = useNavigate()

  return (
    <section className="relative min-h-screen flex items-start justify-center bg-gradient-to-br from-black via-gray-900 to-black pt-32">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-500/20 via-transparent to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Email icon */}
        <div className="mb-8 flex justify-center">
          <div className="w-21 h-21 border-2 border-gray-600 rounded-lg flex items-center justify-center bg-gradient-to-r from-purple-500 to-teal-500">
            <svg 
              className="w-12 h-12 text-white" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </div>
        </div>

        {/* Main heading */}
        <h1 className="text-3xl md:text-6xl font-bold mb-4">
          <span className="text-white">Розумна команда</span>
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
            за кілька хвилин
          </span>
        </h1>

            {/* Description */}
            <p className="text-lg md:text-m text-gray-100 mb-8 max-w-1xl mx-auto leading-relaxed">
              Перетворіть хаотичні знання команди на структуровані рішення з штучним інтелектом
            </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button 
            onClick={() => navigate('/integrations')}
            className="bg-white text-black px-6 py-3 rounded-lg font-medium text-base hover:bg-gray-100 transition-colors"
          >
            Підєднати Notion
          </button>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-gray-800 text-white px-6 py-3 rounded-lg font-medium text-base hover:bg-gray-700 transition-colors border border-gray-600"
          >
            Розпочати безкоштовно
          </button>
        </div>

        {/* Additional info */}
        <div className="mt-12 text-xs text-gray-400">
          <p>Продукт від Team Intelligence.</p>
        </div>
      </div>
    </section>
  )
}
