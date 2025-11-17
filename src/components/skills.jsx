import React from 'react'

export default function Skills(){
  const skills = ['HTML & CSS', 'JavaScript & React', 'Git & GitHub']

  return (
    <section id="skills" className="card">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
    </section>
  )
}
