import React from 'react'

const projects = [
  {
    title: "EV Charging Solution — Sparke (TekMindz)",
    timeframe: "12/2023 - 07/2024",
    tech: ["Java", "Spring Boot", "OCPP 1.6", "PostgreSQL", "Microservices"],
    bullets: [
      "Integrated OCPP 1.6 and created a dynamic pricing system.",
      "Boosted application performance by 50% through query optimizations.",
      "Improved system uptime to 99.98% by implementing fault-tolerant microservices."
    ]
  },
  {
    title: "OpenADR Protocol (GE power stations)",
    timeframe: "12/2023 - 07/2024",
    tech: ["Java", "Spring Boot", "API Integration"],
    bullets: [
      "Implemented OpenADR protocol and API integration to improve demand response.",
      "Achieved near-perfect uptime with optimized database performance."
    ]
  },
  {
    title: "Performance Test Framework",
    timeframe: "08/2024 - Present",
    tech: ["Java", "Spring Boot"],
    bullets: [
      "Built a scalable load testing framework with 50+ scenarios.",
      "Ensured the system could handle up to 10,000 concurrent users.",
      "Improved system reliability by 40% under high-demand conditions."
    ]
  },
  {
    title: "Referral Program Backend — Get Ambassador",
    timeframe: "03/2022 - 10/2022",
    tech: ["Java", "Multiprocessing", "Twilio"],
    bullets: [
      "Optimized CSV uploads with multiprocessing to increase efficiency by 30%.",
      "Integrated Twilio to send SMS notifications to 10,000+ users monthly with 99.9% delivery.",
      "Added 50+ unit tests and raised code coverage to 95%."
    ]
  }
]

export default function Projects(){
  return (
    <section className="card">
      <h2 className="text-xl font-semibold mb-3">Projects & Case Studies</h2>
      <div className="space-y-4">
        {projects.map(p => (
          <div key={p.title} className="border rounded p-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-medium">{p.title}</h3>
                <div className="text-sm text-gray-500">{p.timeframe}</div>
                <div className="text-xs text-gray-600 mt-1">Tech: {p.tech.join(', ')}</div>
              </div>
            </div>
            <ul className="mt-3 text-gray-700 list-disc list-inside space-y-1">
              {p.bullets.map((b,i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm text-gray-500">
        (Project details and metrics are taken from the uploaded resume.) 
      </div>
    </section>
  )
}
