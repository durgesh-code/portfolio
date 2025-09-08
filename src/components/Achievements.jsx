import React from 'react';

export default function Achievements(){
  const items = [
    "Boosted application performance by 50% (multiple projects).",
    "Achieved 99.98% system uptime in mission-critical applications.",
    "Built systems capable of handling 10,000+ concurrent users.",
    "Raised unit test coverage to 95% and ensured 99.9% SMS delivery for large campaigns."
  ]
  return (
    <section className="card">
      <h2 className="text-xl font-semibold mb-3">Key Achievements</h2>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        {items.map(i => <li key={i}>{i}</li>)}
      </ul>
    </section>
  )
}
