import { Check } from 'lucide-react'

export function PricingSection() {
  const plans = [
    {
      name: 'Free Plan',
      emoji: '🆓',
      price: '₴0',
      period: '/ місяць',
      description: 'Ідеально для невеликих команд та тестування функціоналу',
      features: [
        'До 5 користувачів',
        '100 запитів на місяць',
        'Базова база знань',
        '1 навчальна траєкторія',
        '50 ідей в Team Memory',
        'Інтеграція з 1 платформою',
        'Email підтримка'
      ],
      buttonText: 'Розпочати безкоштовно',
      popular: false,
      badge: null
    },
    {
      name: 'Pro Plan',
      emoji: '⭐',
      price: '₴1,200',
      period: '/ місяць',
      yearlyPrice: '₴960 при річній оплаті',
      description: 'Для продуктивних команд, що активно розвиваються',
      features: [
        'До 25 користувачів',
        '2,500 запитів на місяць',
        'Повна база знань з ШІ',
        'Всі навчальні траєкторії',
        'Необмежені ідеї в Team Memory',
        'Всі доступні інтеграції',
        'Пріоритетна підтримка',
        'Розширена аналітика'
      ],
      buttonText: 'Розпочати пробний період',
      popular: true,
      badge: 'НАЙПОПУЛЯРНІШИЙ'
    },
    {
      name: 'Scale Plan',
      emoji: '📈',
      price: '₴3,600',
      period: '/ місяць',
      yearlyPrice: '₴2,880 при річній оплаті',
      description: 'Для великих команд з розвинутими потребами',
      features: [
        'До 100 користувачів',
        '10,000 запитів на місяць',
        'Всі функції Pro +',
        'Користувацькі ролі та дозволи',
        'API доступ',
        'Білий лейбл (white-label)',
        'Менеджер успіху клієнта',
        'SLA 99.5%'
      ],
      buttonText: 'Замовити демо',
      popular: true,
      badge: 'НАЙКРАЩА ЦІННІСТЬ'
    },
    {
      name: 'Enterprise Plan',
      emoji: '🏢',
      price: 'Індивідуальна ціна',
      period: '',
      description: 'Корпоративні рішення з максимальними можливостями',
      features: [
        'Необмежена кількість користувачів',
        'Необмежені запити',
        'Власна інфраструктура',
        'Enterprise SSO',
        'Відповідність GDPR/SOC 2',
        '24/7 технічна підтримка',
        'Користувацькі розробки'
      ],
      buttonText: 'Зв\'язатись з продажами',
      popular: false,
      badge: null
    }
  ]

  return (
    <section id="pricing" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Простий та прозорий тарифний план
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Оберіть план, який підходить саме вашій команді. 
            Можете змінити або скасувати в будь-який час.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-gray-800 rounded-lg p-6 border flex flex-col ${
                plan.popular 
                  ? 'border-purple-500 ring-2 ring-purple-500/20' 
                  : 'border-gray-700'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                  <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{plan.emoji}</span>
                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                </div>
                <div className="mb-3">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 text-sm">{plan.period}</span>
                </div>
                {plan.yearlyPrice && (
                  <p className="text-green-400 text-xs mb-2">
                    {plan.yearlyPrice}
                  </p>
                )}
                <p className="text-gray-400 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start">
                    <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <button 
                className={`w-full py-3 rounded-lg font-medium transition-colors mt-auto ${
                  plan.popular
                    ? 'bg-purple-500 text-white hover:bg-purple-600'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">
            Всі плани включають безкоштовну пробну версію на 14 днів
          </p>
          <button className="text-purple-400 hover:text-purple-300 font-medium">
            Дізнатися більше про тарифи →
          </button>
        </div>
      </div>
    </section>
  )
}
