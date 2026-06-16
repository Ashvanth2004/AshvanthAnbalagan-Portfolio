import useScrollReveal from '../hooks/useScrollReveal'

const jobs = [
  { date: '2025 - 2026', title: 'Java Full Stack Developer Training', company: 'Blue Ball Technologies', desc: 'Currently undergoing intensive training covering end-to-end web development. Gaining hands-on experience building applications using HTML, CSS, Java, Spring Boot, and SQL databases.', delay: 3 },
  { date: 'Mar 2025 - Apr 2025', title: 'Machine Learning Intern', company: 'Thirumoolar IT Solutions Pvt Ltd', desc: 'Successfully completed an internship program in Machine Learning. Gained practical experience in ML concepts, model building, and data-driven problem solving under the guidance of industry mentors.', delay: 4 },
  { date: 'Aug 2024', title: 'Full Stack Web Development Intern', company: '8Queens Software Technologies Pvt Ltd', desc: 'Completed an on-site internship in Full Stack Web Development. Gained hands-on experience in building end-to-end web applications, working with frontend and backend technologies, and understanding real-world development workflows.', delay: 5 },
]

const Experience = () => {
  const [ref, isVisible] = useScrollReveal()
  const cls = (d) => `reveal ${isVisible ? 'visible' : ''} delay-${d}`

  return (
    <section id="experience" ref={ref}>
      <div className={`section-label ${cls(1)}`}>05 - Experience</div>
      <h2 className={cls(2)}>Experience</h2>
      <div className="timeline">
        {jobs.map(({ date, title, company, desc, delay }) => (
          <article key={title} className={`job ${cls(delay)}`}>
            <p className="date">{date}</p>
            <h3>{title}</h3>
            <p><strong>{company}</strong></p>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience