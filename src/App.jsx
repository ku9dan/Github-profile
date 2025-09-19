import React from 'react'
import Header from './Component/Header'
import Profile from './Component/Profile'
//  https://api.github.com/users?per_page=${count}
//  https://api.github.com/users/USERNAME

function App() {
  return (
    <div>
      <Header />
      <Profile />
    </div>
  )
}

export default App