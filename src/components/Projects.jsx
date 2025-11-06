import React from 'react'
const dummyProjects = [
  { title: "Portfolio UI", desc: "Personal portfolio with animations." },
  { title: "Landing Page", desc: "Modern landing page using Tailwind." },
  { title: "Dashboard", desc: "Analytics dashboard with charts." },
];
const Projects = () => {
  return (
   <section id="projects" className="py-28 px-10">
      <h2 className="text-4xl font-bold gradient-text text-center">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-10 mt-14">
        {dummyProjects.map((p, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-purple-700/40 to-blue-700/40 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform backdrop-blur"
          >
            <h3 className="text-2xl font-bold">{p.title}</h3>
            <p className="text-gray-300 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects