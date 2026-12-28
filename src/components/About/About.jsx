import RevealSection from "../RevealSection/RevealSection";
import "./About.css";

function About() {
  return (
    <section id="about" className="about">
      <RevealSection>
        <div className="about__content">
          <h2>A propos <span className='primary-color'>de moi</span></h2>
          <p>
            Développeur full stack, j’ai travaillé un an en alternance chez <span className="primary-color">Hunimalis</span> sur des applications PHP/Symfony utilisées par des professionnels. Pendant cette alternance, je me suis formé à React, Next.js et Node.js avec OpenClassrooms.
          </p>
          <p>
            <span className="primary-color">Certifié RNCP niveau 5 (Bac+2) - Développeur web et web mobile</span>, je combine <span className="primary-color">autonomie, rigueur technique et capacité d'adaptation</span>.
          </p>
          <p>
            Disponible pour un poste de développeur full stack, je recherche des projets stimulants où mettre à profit mes compétences et ma soif d'apprendre de nouvelles technologies.
          </p>
        </div>
        <div className="about__btns">
          <a 
            href="https://cv.alexdelapierre.fr/"
            target="_blank" 
            rel="noopener noreferrer"  
            className="btn btn-cv btn-primary btn-primary:hover">Mon CV Web</a>
          <a
            href="/cv/CV_DELAPIERRE_Alexandre_Developpeur_web_Full-Stack.pdf"
            download
            className="btn btn-cv btn-secondary btn-secondary:hover"
          >
            Mon CV PDF
          </a>
        </div>
      </RevealSection>
    </section>
  );
}

export default About;
