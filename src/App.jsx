import { useState, useRef, useEffect } from 'react'
import ChatMessage from './components/ChatMessage'
import TypingIndicator from './components/TypingIndicator'
import SuggestedQuestions from './components/SuggestedQuestions'
import ChatInput from './components/ChatInput'
import styles from './App.module.css'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export default function App() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [sessionId, setSessionId] = useState(null)
  const [latestAssistantIdx, setLatestAssistantIdx] = useState(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (question) => {
    setError(null)
    setLatestAssistantIdx(null)
    const userMessage = { role: 'user', content: question }
    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    try {
      const body = { question }
      if (sessionId) body.session_id = sessionId

      const res = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`)
      }

      const data = await res.json()
      if (data.session_id) setSessionId(data.session_id)
      const assistantMessage = {
        role: 'assistant',
        content: data.answer,
        follow_ups: data.follow_ups || [],
      }
      setMessages((prev) => {
        const updated = [...prev, assistantMessage]
        setLatestAssistantIdx(updated.length - 1)
        return updated
      })
    } catch (err) {
      setError('Unable to reach the server. Please ensure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const isEmpty = messages.length === 0

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logoMark} />
          <div className={styles.headerText}>
            <h1 className={styles.title}>W&B Assistant</h1>
            <p className={styles.subtitle}>Your Word & Brown insurance knowledge assistant.</p>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.chatArea}>
          {isEmpty && !loading && (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                <div className={styles.emptyIconInner} />
              </div>
              <h2 className={styles.emptyTitle}>How can I help you today?</h2>
              <p className={styles.emptySubtitle}>
                Ask me anything about Technossus — our services, industries, or case studies.
              </p>
              <SuggestedQuestions onSelect={sendMessage} />
            </div>
          )}

          {messages.map((msg, i) => (
            <ChatMessage
              key={i}
              message={msg}
              showFollowUps={i === latestAssistantIdx}
              onFollowUpSelect={sendMessage}
            />
          ))}

          {loading && <TypingIndicator />}

          {error && (
            <div className={styles.error}>
              <span className={styles.errorIcon}>!</span>
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      <footer className={styles.footer}>
        <ChatInput onSend={sendMessage} disabled={loading} />
      </footer>
    </div>
  )
}
