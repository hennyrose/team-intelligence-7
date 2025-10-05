export function FeaturesSection() {
  const features = [
    {
      icon: '⚡',
      title: 'Миттєві відповіді',
      description: 'Отримуйте точні відповіді з рівнем довіри до 92% на основі знань вашої команди та документації.'
    },
    {
      icon: '🎯',
      title: 'Персоналізовані траєкторії навчання',
      description: 'Індивідуальні програми розвитку для кожного члена команди на основі їхніх навичок та цілей.'
    },
    {
      icon: '💡',
      title: 'Захоплення командних ідей',
      description: 'Зберігайте та розвивайте ідеї команди, щоб вони не губилися в хаосі повсякденних завдань.'
    },
    {
      icon: '🔗',
      title: 'Інтеграція з улюбленими інструментами',
      description: 'Підключайте Notion, Slack, Google Calendar та інші платформи для централізованого доступу до інформації.'
    },
    {
      icon: '🧠',
      title: 'AI-асистент команди',
      description: 'Розумний помічник, який аналізує контекст та надає релевантні рекомендації для вашої роботи.'
    },
    {
      icon: '📊',
      title: 'Аналітика та інсайти',
      description: 'Відстежуйте прогрес команди, виявляйте тренди та приймайте рішення на основі даних.'
    }
  ]

  return (
    <section className="py-20 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Large Title */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl">
            Ключові переваги для вашої команди
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group"
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-12 h-12 flex items-center justify-center">
                  <span className="text-4xl">{feature.icon}</span>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 leading-tight">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-base text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
