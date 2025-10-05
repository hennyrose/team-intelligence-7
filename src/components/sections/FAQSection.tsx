import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'Як швидко можна налаштувати Team Intelligence для нашої команди?',
      answer: 'Базове налаштування займає лише 10-15 хвилин. Підключіть ваш Notion workspace, додайте членів команди та Team Intelligence автоматично проаналізує ваші документи. Повне налаштування з усіма інтеграціями зазвичай займає до 1 години.'
    },
    {
      question: 'Чи зберігаються наші дані в безпеці?',
      answer: 'Так, безпека даних - наш найвищий пріоритет. Всі дані шифруються за допомогою AES-256. Ми використовуємо AWS з серверами в ЄС. Team Intelligence відповідає вимогам GDPR та SOC 2 Type II. Ваші дані ніколи не передаються третім сторонам.'
    },
    {
      question: 'Яка точність відповідей системи ШІ?',
      answer: 'Наша система досягає 87-92% точності відповідей завдяки розвинутій обробці природної мови. Кожна відповідь супроводжується показником довіри та прямими посиланнями на джерела.'
    },
    {
      question: 'Чи можна використовувати Team Intelligence українською мовою?',
      answer: 'Так! Team Intelligence повністю підтримує українську мову. Ви можете задавати питання українською, отримувати відповіді українською, а також користуватись інтерфейсом українською мовою.'
    },
    {
      question: 'Що включає навчальна система SkillSmith?',
      answer: 'SkillSmith - це адаптивна платформа навчання з траєкторіями для різних ролей: Frontend розробник, Product Manager, DevOps інженер. Система включає інтерактивні тести, відстеження прогресу та персоналізовані рекомендації.'
    },
    {
      question: 'Як працює система Team Memory?',
      answer: 'Team Memory автоматично захоплює та оцінює командні ідеї за допомогою ШІ. Система присвоює кожній ідеї оцінку релевантності (45-89%) та відстежує статус розвитку.'
    },
    {
      question: 'Чи можна інтегрувати з нашими поточними інструментами?',
      answer: 'Абсолютно! Ми підтримуємо Notion, Google Calendar, розробляємо Slack та Microsoft Teams. Для Enterprise клієнтів доступні користувацькі API.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Часті питання
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800 transition-colors"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-6">
            Не знайшли відповідь на своє питання?
          </p>
          <button className="bg-purple-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-purple-600 transition-colors">
            Зв'язатися з підтримкою
          </button>
        </div>
      </div>
    </section>
  )
}
