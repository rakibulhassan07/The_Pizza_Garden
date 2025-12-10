import { useState, useEffect } from 'react'
import Home from './Components/Home/Home'
import LoadingScreen from './Components/LoadingScreen/LoadingScreen'
import './App.css'

function App() {
  const [loading, setLoading] = useState(() => {
    // Check if the user has already seen the loading screen in this session
    const hasSeenLoading = sessionStorage.getItem('hasSeenLoading')
    return !hasSeenLoading
  })

  const handleLoadingComplete = () => {
    setLoading(false)
    // Mark that the loading screen has been shown in this session
    sessionStorage.setItem('hasSeenLoading', 'true')
  }

  return (
    <>
      {loading ? (
        <LoadingScreen onLoadingComplete={handleLoadingComplete} />
      ) : (
        <Home />
      )}
    </>
  )
}

export default App
