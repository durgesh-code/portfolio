import React from 'react'

const skills = {
  "Languages & Frameworks": ["Java", "Python", "Spring Boot", "Django", "REST APIs", "Microservices"],
  "Messaging & Streaming": ["Apache Kafka", "Event-Driven Architecture"],
  "Databases": ["PostgreSQL", "MySQL", "SQL", "Database Design & Optimization"],
  "DevOps & Tools": ["Docker", "Git", "Maven", "CI/CD", "Linux"],
  "Testing & Quality": ["JUnit", "Postman", "Integration Testing", "Test Automation"],
  "AI & Productivity": ["Prompting", "GitHub Copilot", "ChatGPT", "LLM-based Workflow Automation"]
}

export default function Skills(){
  return (
    <section className="card">
      <h2 className="text-xl font-semibold mb-3">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(skills).map(([cat, list]) => (
          <div key={cat}>
            <h3 className="text-sm font-medium text-gray-700 mb-2">{cat}</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              {list.map(s => <li key={s}>• {s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
