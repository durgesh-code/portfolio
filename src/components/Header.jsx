import React from 'react'

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="container flex items-center justify-between py-6">
        <div>
          <h1 className="text-2xl font-bold">Durgesh Yadav</h1>
          <p className="text-sm text-gray-600">Senior Software Engineer — Greater Noida, UP</p>
        </div>
        <div className="space-x-3">
          <a href="/resume.pdf" download className="bg-indigo-600 text-white px-4 py-2 rounded">Download Resume</a>
          <a href="https://www.linkedin.com/in/durgesh-yadav-905931224" target="_blank" rel="noreferrer" className="text-indigo-600">LinkedIn</a>
        </div>
      </div>
    </header>
  )
}
