import RevealSection from "../RevealSection/RevealSection";
import "./Projects.css";
import Card from "../Card/Card";
import projectsData from "../../data/projectsData";

const groups = [
  { stack: "js", title: "React / Next.js / Node.js" },
  { stack: "php", title: "PHP / Symfony" },
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <RevealSection>
        <h2>Mes <span className='primary-color'>Projets</span></h2>
        <h3 className="projects-title">Projets professionnels pour Hunimalis</h3>
        <div className="projectCards-grid">
          {projectsData
            .filter((project) => project.stack === "pro")
            .map((project) => (
              <Card key={project.title} {...project} />
            ))}
        </div>
        <h3 className="projects-title">Projets personnels et de formation</h3>
        {groups.map((group) => (
          <div key={group.stack}>
            <h4 className="projects-group-title">{group.title}</h4>
            <div className="projectCards-grid">
              {projectsData
                .filter((project) => project.stack === group.stack)
                .map((project) => (
                  <Card
                    key={project.title}
                    imageMobile={project.imageMobile}
                    imageDesktop={project.imageDesktop}
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                    liveLink={project.liveLink}
                    codeLink={project.codeLink}
                  />
                ))}
            </div>
          </div>
        ))}
      </RevealSection>
    </section>
  );
}

export default Projects;
