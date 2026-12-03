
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
      ? `mailto:${contactDetails.email}`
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
    <section className="relative min-h-screen px-6 md:px-16 py-16">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">

        {/* Contact Information */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="min-w-0"
        >

          <p className="text-red-500 tracking-[6px] text-sm mb-6">
            04 / GET IN TOUCH
          </p>

          <h1 className="text-5xl md:text-7xl font-black">
            Let's
            <span className="block text-red-500">
              Connect.
            </span>
          </h1>

          <p className="text-gray-400 leading-relaxed mt-6 max-w-lg">
            I am open to internship opportunities,
            professional collaborations and innovative
            projects in Cybersecurity, IoT and Software
            Development.
          </p>

          {/* Contact Cards */}

          <div className="space-y-4 mt-10">

            {contacts.map((item, index) => {
              const Icon = item.icon;

              const content = (
                <>
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-xl bg-red-500/10">
                    <Icon
                      size={23}
                      className="text-red-500"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold">
                      {item.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-1">
                      {item.description}
                    </p>
                  </div>

                  {item.link ? (
                    <ArrowUpRight
                      size={20}
                      className="text-red-500 shrink-0"
                    />
                  ) : (
                    <span className="text-xs text-gray-500 shrink-0">
                      Coming soon
                    </span>
                  )}
                </>
              );

              const cardStyle =
                "flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl border border-red-500/20 bg-white/[0.03] hover:border-red-500/60 transition-colors";

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={item.link ? { x: 5 } : {}}
                >

                  {item.link ? (
                    <a
                      href={item.link}
                      target={
                        item.title === "Email"
                          ? undefined
                          : "_blank"
                      }
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.title}`}
                      className={cardStyle}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={cardStyle}>
                      {content}
                    </div>
                  )}

                </motion.div>
              );
            })}

          </div>

          {/* Resume Button */}

          {contactDetails.resume ? (
            <a
              href={contactDetails.resume}
              download
              className="inline-flex items-center gap-3 mt-8 px-8 py-4 rounded-xl bg-red-600 hover:bg-red-700 font-semibold transition-colors"
            >
              <Download size={20} />
              Download Resume
            </a>
          ) : (
            <button
              disabled
              className="inline-flex items-center gap-3 mt-8 px-6 sm:px-8 py-4 rounded-xl border border-red-500/30 text-gray-500 cursor-not-allowed"
            >
              <Download size={20} />
              Resume Coming Soon
            </button>
          )}

        </motion.div>

        {/* 3D Globe */}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-full min-w-0"
        >

          <ContactGlobe />

          <p className="text-center text-red-500/70 text-xs tracking-[5px]">
            GLOBAL CONNECTION
          </p>

        </motion.div>

      </div>

      {/* Footer */}

      <footer className="max-w-7xl mx-auto mt-20 pt-8 border-t border-red-500/15 text-center">

        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Akeel.
          Designed & Developed with Passion.
        </p>

      </footer>

    </section>
  );
}
