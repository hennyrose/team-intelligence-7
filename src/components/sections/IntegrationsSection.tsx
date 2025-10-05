export function IntegrationsSection() {
  const technologies = [
    { name: 'Notion', logo: '📝' },
    { name: 'Slack', logo: '💬' },
    { name: 'Google Calendar', logo: '📅' },
    { name: 'GitHub', logo: '🐙' },
    { name: 'Jira', logo: '🔷' },
    { name: 'Trello', logo: '📋' },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-950 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Інтегрується з вашими улюбленими інструментами
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Підключайте Team Intelligence до будь-якого робочого середовища, щоб ви отримували відповіді з тих даних, де вони вже живуть.
          </p>
        </div>

        {/* Technology grid - simple centered logos */}
        <div className="flex justify-center mb-12">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 md:gap-12">
            {technologies.map((tech, index) => (
              <div 
                key={index}
                className="group flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300 group-hover:scale-110">
                  <span className="text-3xl md:text-4xl">{tech.logo}</span>
                </div>
                <span className="text-gray-400 text-xs md:text-sm font-medium text-center group-hover:text-white transition-colors">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Additional integrations */}
        <div className="text-center">
          <p className="text-gray-400 text-sm md:text-base">
            Не знайшли свою технологію? Ми постійно додаємо нові інтеграції.
          </p>
        </div>
      </div>
    </section>
  )
}
