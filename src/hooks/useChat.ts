import { useAppStore } from '../stores/appStore'

export function useChat() {
  const { chatOpen, toggleChat } = useAppStore()
  return { chatOpen, toggleChat }
}
