import useScrollReveal from '../hooks/useScrollReveal'

const cards = [
  { title: 'Backend Engineering', desc: 'Spring Boot, Java, Hibernate, authentication flows, API validation, and maintainable service layers.', delay: 2 },
  { title: 'Frontend Development', desc: 'Responsive React, HTML, CSS, JavaScript, clean UI structure, and API-integrated user experiences.', delay: 3 },
  { title: 'Delivery Mindset', desc: 'Git-based workflow, testing basics, Docker awareness, Postman validation, and production-minded debugging.', delay: 4 },
]

const About = () => {
  const [ref, isVisible] = useScrollReveal()
  const cls = (d) => `reveal ${isVisible ? 'visible' : ''} delay-${d}`

  return (
    <section id="about" ref={ref}>
      <div className={`section-label ${cls(1)}`}>03 - About</div>
      <h2 className={cls(2)}>About Me</h2>
      <p className={cls(3)}>
        I am Ashvanth, a Java full-stack developer focused on building practical web applications from frontend to backend. My core work includes Spring Boot services, REST API design, React interfaces, SQL and MongoDB data models, and deployment-ready development practices.
      </p>
      <div className="about-grid">
        {cards.map(({ title, desc, delay }) => (
          <article key={title} className={cls(delay)}>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default About