import React from "react";
import "./Socials.css";
import LinkedinIcon from "../../assets/icons/Linkedin-white.svg";
import GithubIcon from "../../assets/icons/github-white-60.svg";
import CVIcon from "../../assets/icons/CV-white-48.png";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiDocumentText } from "react-icons/hi"; // pour l’icône de CV

function Socials({ align = "center" }) {

  // On ajoute la classe correspondante selon la prop
  let containerClass = "socials-container";
  if (align === "left") containerClass += " align-left";
  else if (align === "right") containerClass += " align-right";

	return (
		<div className={containerClass}>
      <div className="social">
        <a
          href="https://www.linkedin.com/in/alexandre-delapierre/"
          className="social-icon-link"
          target="_blank"
          rel="noreferrer"
        >
          {/* <img
            src={LinkedinIcon}
            alt="Alexandre Delapierre Linkedin Profile"
            className="social-icon"
          /> */}
          <FaLinkedin className="social-icon" />
        </a>
      </div>

      <div className="social">
        <a
          href="https://github.com/AlexDelapierre"
          className="social-icon-link"
          target="_blank"
          rel="noreferrer"
        >
          {/* <img
            src={GithubIcon}
            alt="Alexandre Delapierre Github Profile"
            className="social-icon"
          /> */}
          <FaGithub className="social-icon" />
        </a>
      </div>

      <div className="social">
        <a
          href="https://cv.alexandredelapierre.fr/"
          className="social-icon-link"
          target="_blank"
          rel="noreferrer"
        >
          {/* <img
            src={CVIcon}
            alt="Alexandre Delapierre CV inline"
            className="social-icon"
          /> */}
          <HiDocumentText className="social-icon" />
        </a>
      </div>
    </div>
	);
}

export default Socials;
