import React from 'react'
import Header from './components/Header'
import About from './components/about'
import Hobbies from './components/hobbies'
import Skills from './components/skills'

export default function App() {
  return (
    <div className="page">
      <Header />
      <main className="container">
        <About />
        <Hobbies />
        <Skills />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Your Full Name — Built with React + Vite
      </footer>
    </div>
  )
}
