import "./TitaniumHorizon.css";

import { motion } from "framer-motion";
import { Mail, Download, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ContactGlobe from "./ContactGlobe";

const contactDetails = {
  email: "akeelkhan070707@gmail.com",
  github: "https://github.com/akeelkhan070707-ops",
  linkedin: "https://www.linkedin.com/in/pathan-akeel-khadar-khan-517688371/",
  resume: ""
};

const contacts = [
  {
    icon: Mail,
    title: "Email",
    description: "Professional inquiries",
    link: contactDetails.email
      ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactDetails.email)}`
      : ""
  },
  {
    icon: FaGithub,
    title: "GitHub",
    description: "Explore my repositories",
    link: contactDetails.github
  },
  {
    icon: FaLinkedin,
    title: "LinkedIn",
    description: "Professional network",
    link: contactDetails.linkedin
  }
];

export default function Contact() {
  return (
    <section className="horizon-page">

      <div className="horizon-atmosphere" />

      <div className="horizon-topline">
        <span>04 / GLOBAL CONNECTION</span>
        <span>TITANIUM NOIR / 2026</span>
      </div>

      <div className="horizon-layout">

        <motion.div
          className="horizon-intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        >

          <div className="horizon-availability">
            <i /> OPEN TO INTERNSHIPS
          </div>

          <h1>
            Let's build
            <span>something</span>
            extraordinary.
          </h1>

          <p className="horizon-description">
            Open to internship opportunities, meaningful
            collaborations and innovative projects in
            Cybersecurity, IoT and Software Development.
          </p>

          <div className="horizon-links">

            {contacts.filter(item => item.link).map((item, index) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="horizon-link"
                >
                  <Icon size={21} />

                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>

                  <span className="horizon-link-index">
                    0{index + 1}
                  </span>

                  <ArrowUpRight size={18} />
                </a>
              );
            })}

          </div>

          {contactDetails.resume ? (
            <a
              href={contactDetails.resume}
              download
              className="horizon-resume"
            >
              <Download size={17} />
              Download Resume
            </a>
          ) : (
            <p className="horizon-resume-pending">
              <Download size={15} />
              Resume coming soon
            </p>
          )}

        </motion.div>

        <motion.div
          className="horizon-art"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="horizon-halo" />

          <div className="horizon-globe">
            <ContactGlobe />
          </div>

          <div className="horizon-caption">
            <span>FIG. 04 / TITANIUM HORIZON</span>
            <h2>Beyond<br />distances.</h2>
            <p>IDEAS HAVE NO BOUNDARIES.</p>
          </div>

        </motion.div>

      </div>

      <footer className="horizon-footer">
        <span>DESIGNED WITH INTENTION.</span>
        <span>INDEPENDENT DEVELOPER / PORTFOLIO</span>
        <span>&copy; {new Date().getFullYear()} AKEEL KHAN</span>
      </footer>

    </section>
  );
}
