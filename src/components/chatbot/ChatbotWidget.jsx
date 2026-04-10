import { MessageCircle, SendHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { courses } from '../../data/courses'

const welcomeMessage = {
  role: 'bot',
  content:
    'Hi, I am your learning assistant. Ask about courses, pricing, dashboard, or what to learn next.',
}

const getBotResponse = (inputText) => {
  const text = inputText.toLowerCase().trim()

  if (!text) {
    return 'Please type a question so I can help.'
  }

  if (text.includes('free') || text.includes('price')) {
    return 'You can use the Price filter on Courses page. We have free and paid tracks.'
  }

  if (text.includes('dashboard') || text.includes('progress')) {
    return 'Open Dashboard to see enrolled courses, lesson progress, and wishlist.'
  }

  if (text.includes('login') || text.includes('signup') || text.includes('account')) {
    return 'Create an account from Signup, then login. Your session is stored locally in your browser.'
  }

  const matchedCourse = courses.find((course) => {
    const haystack = `${course.title} ${course.category} ${course.tags.join(' ')}`.toLowerCase()
    return text.split(' ').some((token) => token.length > 2 && haystack.includes(token))
  })

  if (matchedCourse) {
    return `Based on your interest, try "${matchedCourse.title}". It is a ${matchedCourse.level} ${matchedCourse.category} course.`
  }

  return 'Try asking about React, UX, free courses, dashboard, or learning recommendations.'
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([welcomeMessage])
  const navigate = useNavigate()

  const quickActions = useMemo(
    () => [
      { label: 'Go to Courses', action: () => navigate('/courses') },
      { label: 'Open Dashboard', action: () => navigate('/dashboard') },
      { label: 'Find React Course', prompt: 'Recommend a React course' },
    ],
    [navigate],
  )

  const sendMessage = (text) => {
    const messageText = text ?? input

    if (!messageText.trim()) {
      return
    }

    const userMessage = {
      id: `${Date.now()}_user`,
      role: 'user',
      content: messageText,
    }

    const botMessage = {
      id: `${Date.now()}_bot`,
      role: 'bot',
      content: getBotResponse(messageText),
    }

    setMessages((prev) => [...prev, userMessage, botMessage])
    setInput('')
  }

  return (
    <div
      className="fixed right-5 z-[65]"
      style={{ bottom: 'calc(4.5rem + var(--safe-bottom))' }}
    >
      {isOpen && (
        <div className="glass mb-3 flex h-[470px] w-[min(92vw,370px)] flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-[color:var(--border)] px-4 py-3">
            <p className="font-semibold">Learning Assistant</p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 transition hover:bg-slate-200 dark:hover:bg-slate-700"
              aria-label="Close chatbot"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3">
            {messages.map((message, index) => (
              <div
                key={message.id || index}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm ${
                  message.role === 'user'
                    ? 'ml-auto bg-brand-600 text-white'
                    : 'bg-white/80 text-slate-700 dark:bg-slate-800 dark:text-slate-100'
                }`}
              >
                {message.content}
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-[color:var(--border)] p-3">
            <div className="flex flex-wrap gap-2">
              {quickActions.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold transition hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
                  onClick={() => {
                    if (item.action) {
                      item.action()
                      return
                    }

                    sendMessage(item.prompt)
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    sendMessage()
                  }
                }}
                placeholder="Ask me anything about learning"
                className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm outline-none ring-brand-300 transition focus:ring-2 dark:border-slate-600 dark:bg-slate-800"
              />
              <button
                type="button"
                onClick={() => sendMessage()}
                className="btn-primary px-3"
                aria-label="Send"
              >
                <SendHorizontal size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        className="floating-orb inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-xl transition hover:scale-105"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle chatbot"
      >
        <MessageCircle size={22} />
      </button>
    </div>
  )
}

export default ChatbotWidget
