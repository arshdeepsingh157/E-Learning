import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import ChatbotWidget from '../components/chatbot/ChatbotWidget'
import Footer from '../components/common/Footer'
import Navbar from '../components/common/Navbar'
import ToastContainer from '../components/common/ToastContainer'

const MainLayout = () => {
  useEffect(() => {
    const updateTaskbarInset = () => {
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight
      const viewportInset = Math.max(0, Math.round(window.innerHeight - viewportHeight))

      const screenHeight = window.screen?.height ?? viewportHeight
      const availableHeight = window.screen?.availHeight ?? viewportHeight
      const screenInset = Math.max(0, Math.round(screenHeight - availableHeight))

      const nearFullscreen = Math.abs(window.outerHeight - screenHeight) < 160
      const inferredTaskbarInset = nearFullscreen ? screenInset : 0
      const finalInset = Math.max(viewportInset, inferredTaskbarInset)

      document.documentElement.style.setProperty('--taskbar-inset', `${finalInset}px`)
    }

    updateTaskbarInset()

    window.addEventListener('resize', updateTaskbarInset)
    window.addEventListener('fullscreenchange', updateTaskbarInset)
    window.visualViewport?.addEventListener('resize', updateTaskbarInset)

    return () => {
      window.removeEventListener('resize', updateTaskbarInset)
      window.removeEventListener('fullscreenchange', updateTaskbarInset)
      window.visualViewport?.removeEventListener('resize', updateTaskbarInset)
    }
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
      <ChatbotWidget />
    </div>
  )
}

export default MainLayout
