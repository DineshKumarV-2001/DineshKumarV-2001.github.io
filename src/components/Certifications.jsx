
import { motion } from "framer-motion";
import {
  Award,
  FileText,
  ExternalLink,
  Download
} from "lucide-react";

const certificateUrl = "/certificates/fita-data-engineering.pdf";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-heading">
            <span className="section-label">PROFESSIONAL DEVELOPMENT</span>
            <h2>
              Certifications & <span className="gradient-text">Learning</span>
            </h2>
            <p>
              Professional training and continuous learning in
              Data Engineering and Cloud Technologies.
            </p>
          </div>

          <div className="certification-card">
            <div className="certification-icon">
              <Award size={32} />
            </div>

            <div className="certification-content">
              <span className="certification-label">
                DATA ENGINEERING
              </span>

              <h3>Data Engineering Certification</h3>

              <p>
                FITA Academy, Tambaram
              </p>

              <div className="certification-meta">
                <span>Completed: November 2026</span>
                <span>Certificate No: 41788</span>
              </div>

              <div className="certification-actions">
                <a
                  href={certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={16} />
                  View Certificate
                </a>

                <a
                  href={certificateUrl}
                  download="FITA_Data_Engineering_Certificate.pdf"
                  className="btn btn-outline"
                >
                  <Download size={16} />
                  Download PDF
                </a>
              </div>
            </div>

            <div className="certification-document">
              <FileText size={54} />
              <span>PDF CERTIFICATE</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
