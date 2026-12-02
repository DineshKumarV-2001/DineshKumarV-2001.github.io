
import { useState } from "react";
import { motion } from "framer-motion";
import { X, Award, ExternalLink } from "lucide-react";

export default function Certifications() {
  const [showCertificate, setShowCertificate] = useState(false);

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
            <span className="section-label">
              PROFESSIONAL DEVELOPMENT
            </span>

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

              <p>FITA Academy, Tambaram</p>

              <div className="certification-meta">
                <span>Completed: November 2026</span>
                <span>Certificate No: 41788</span>
              </div>

              <div className="certification-actions">
                <button
                  type="button"
                  onClick={() => setShowCertificate(true)}
                  className="btn btn-primary"
                >
                  <ExternalLink size={16} />
                  View Certificate
                </button>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {showCertificate && (
        <div
          className="certificate-modal"
          onClick={() => setShowCertificate(false)}
        >
          <div
            className="certificate-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="certificate-close"
              onClick={() => setShowCertificate(false)}
              aria-label="Close certificate"
            >
              <X size={24} />
            </button>

            <img
              src="/certificates/fita-certificate-1.png"
              alt="FITA Academy Data Engineering Certificate"
            />
          </div>
        </div>
      )}
    </section>
  );
}
