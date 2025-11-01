import React from 'react'
import AppRoutes from './routes/AppRoutes.jsx'
import UserProvider from './context/user.context'
import { BrowserRouter } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
      <UserProvider>
        <AppRoutes />
      </UserProvider>
    </BrowserRouter>
  )
}

export default App