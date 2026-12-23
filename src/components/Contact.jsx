
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  ArrowUpRight,
  Send,
  Download
} from "lucide-react";

const contacts = [
  {
    name: "Email",
    value: "dineshkumar21sep@gmail.com",
    icon: Mail,
    url: "mailto:dineshkumar21sep@gmail.com"
  },
  {
    name: "LinkedIn",
    value: "Connect professionally",
    icon: Linkedin,
    url: "https://linkedin.com/in/dineshkumar-vinothkumar/"
  },
  {
    name: "GitHub",
    value: "Explore my repositories",
    icon: Github,
    url: "https://github.com/DineshKumarV-2001"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">

        <motion.div
          className="contact-main"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="eyebrow">06 / LET'S CONNECT</p>

          <h2>
            Let's Build Something
            <br />
            <span className="gradient-text">With Data.</span>
          </h2>

          <p className="contact-description">
            Interested in Data Engineering opportunities,
            cloud data platforms or collaborating on data projects?
            Let's connect.
          </p>

          <a
            href="mailto:dineshkumar21sep@gmail.com?subject=Data%20Engineering%20Opportunity"
            className="btn btn-primary contact-cta"
          >
            <Send size={17} />
            Get In Touch
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

        <div className="contact-grid">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <motion.a
                key={contact.name}
                href={contact.url}
                target={contact.name === "Email" ? undefined : "_blank"}
                rel={contact.name === "Email" ? undefined : "noreferrer"}
                className="contact-card card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="contact-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <h3>{contact.name}</h3>
                  <p>{contact.value}</p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="contact-arrow"
                />
              </motion.a>
            );
          })}
        </div>

        <div className="contact-location">
          <MapPin size={16} />
          Chennai, Tamil Nadu, India
        </div>

        <div className="resume-download">
          <div>
            <h3>Want to know more about my experience?</h3>
            <p>View my professional resume.</p>
          </div>

          <a
            href="/documents/Dinesh_Kumar_Data_Engineer_Resume.pdf"
            download="Dinesh_Kumar_Data_Engineer_Resume.pdf"
          >
            Download Resume
          </a>
        </div>

      </div>
    </section>
  );
}
