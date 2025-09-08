import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'

export default function App() {
  return (
    <div>
      <Header />
      <main className="container">
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <footer className="text-center p-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Durgesh Yadav — Software Engineer
      </footer>
    </div>
  )
}
