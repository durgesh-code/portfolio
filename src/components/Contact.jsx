import React from 'react'

export default function Contact(){
  return (
    <section className="card">
      <h2 className="text-xl font-semibold mb-3">Contact</h2>
      <p className="text-gray-700 mb-2">Email: <a href="mailto:durgeshyadav848@gamil.com" className="text-indigo-600">durgeshyadav848@gamil.com</a></p>
      <p className="text-gray-700 mb-2">LinkedIn: <a className="text-indigo-600" href="https://www.linkedin.com/in/durgesh-yadav-905931224" target="_blank" rel="noreferrer">linkedin.com/in/durgesh-yadav-905931224</a></p>
      <p className="text-gray-600 text-sm mt-3">Tip: include a GitHub link or demo links for any public repos to show code samples.</p>
    </section>
  )
}
