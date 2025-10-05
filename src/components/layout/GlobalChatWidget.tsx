import { useEffect } from 'react'

declare global {
  interface Window {
    createChat: any
  }
}

export function GlobalChatWidget() {
  useEffect(() => {
    // Load n8n chat CSS
    const link = document.createElement('link')
    link.href = 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css'
    link.rel = 'stylesheet'
    document.head.appendChild(link)

    // Add custom CSS to change widget button color to purple
    const customStyle = document.createElement('style')
    customStyle.textContent = `
      .n8n-chat-widget-button {
        background-color: #8b5cf6 !important;
        border-color: #8b5cf6 !important;
      }
      .n8n-chat-widget-button:hover {
        background-color: #7c3aed !important;
        border-color: #7c3aed !important;
      }
    `
    document.head.appendChild(customStyle)

    // Load n8n chat script
    const script = document.createElement('script')
    script.type = 'module'
    script.textContent = `
      import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';
      window.createChat = createChat;
    `
    document.head.appendChild(script)

    // Initialize chat immediately
    setTimeout(() => {
      if (window.createChat) {
        window.createChat({
          webhookUrl: 'https://bruk4.app.n8n.cloud/webhook/7e886d07-e59b-477e-a5a4-76c84d333793/chat',
          initialMessages: [
            'Привіт! 👋',
            'Маєш питання по продукту?'
          ],
          i18n: {
            en: {
              title: 'Привіт! 👋',
              subtitle: "Запитуй якщо з'являються запитання.",
              footer: '',
              getStarted: 'New Conversation',
              inputPlaceholder: 'Напиши своє запитання..',
            },
          },
        })
      }
    }, 1000)

    return () => {
      document.head.removeChild(link)
      document.head.removeChild(script)
      document.head.removeChild(customStyle)
    }
  }, [])

  return null
}
