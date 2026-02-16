import { createContext, useContext, useState, useEffect } from 'react'

const ToggleContext = createContext()

export function ToggleProvider({ children }) {
  const [isAgent, setIsAgent] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('mode') === 'agent'
  })

  return (
    <ToggleContext.Provider value={{ isAgent, setIsAgent }}>
      {children}
    </ToggleContext.Provider>
  )
}

export function useToggle() {
  return useContext(ToggleContext)
}
