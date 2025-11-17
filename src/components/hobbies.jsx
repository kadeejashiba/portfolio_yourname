import React from 'react'

const hobbies = [
  { title: 'Coding', desc: 'Building small projects and learning new libraries.' },
  { title: 'Reading', desc: 'Reading tech blogs, fiction, and tutorials.' },
  { title: 'Photography', desc: 'Capturing everyday moments and landscapes.' }
]

export default function Hobbies(){
  return (
    <section id="hobbies" className="card">
      <h2>Hobbies & Interests</h2>
      <div className="hobby-list">
        {hobbies.map((h, i) => (
          <div key={i} className="hobby">
            <h3>{h.title}</h3>
            <p>{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
