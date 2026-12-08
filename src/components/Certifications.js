import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { Document, Page } from "react-pdf";
import ReactResizeDetector from "react-resize-detector";
import CertificationModal from "./CertificationModal";
import ScotiabankCert1 from "../Assets/ricardo-lopez-whitebelt-cert.pdf";
import MicrosoftGithubCopilot from "../Assets/microsoft-github-copilot.pdf";
import GithubCopilotAssessment from "../Assets/github-copilot-assessment.pdf";
import TokenCostOptimization from "../Assets/token-cost-optimization.pdf";
import { PDF_DOCUMENT_OPTIONS } from "../config/pdfConfig";

import "../scss/Certifications.scss";

const CERTIFICATIONS = [
  { id: 1, pdf: ScotiabankCert1 },
  { id: 2, pdf: MicrosoftGithubCopilot },
  { id: 3, pdf: GithubCopilotAssessment },
  { id: 4, pdf: TokenCostOptimization },
];

const ChevronIcon = ({ direction }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {direction === "prev" ? (
      <polyline points="15 18 9 12 15 6" />
    ) : (
      <polyline points="9 18 15 12 9 6" />
    )}
  </svg>
);

const Certifications = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedCertification, setSelectedCertification] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isSmallPhone, setIsSmallPhone] = useState(window.innerWidth <= 390);

  const handleWindowResize = (width) => {
    setIsMobile(width <= 768);
    setIsSmallPhone(width <= 390);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % CERTIFICATIONS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? CERTIFICATIONS.length - 1 : prevIndex - 1
    );
  };

  const handleCertificationClick = (cert) => {
    setSelectedCertification(cert);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedCertification(null);
  };

  const activeCertification = CERTIFICATIONS[currentIndex];

  return (
    <section id="certifications">
      <div
        className="col-md-12"
        style={{ paddingTop: "32px", paddingBottom: "40px" }}
      >
        <Row className="justify-content-center">
          <Col xs="auto">
            <h2 className="section-title m-0">Certifications</h2>
          </Col>
        </Row>

        <Row className="justify-content-center" style={{ marginTop: "36px" }}>
          <Col xs={12} md={10} lg={8}>
            <div className="carousel-container">
              <button
                type="button"
                className="carousel-button carousel-button-prev"
                onClick={handlePrev}
                aria-label="Previous certification"
              >
                <ChevronIcon direction="prev" />
              </button>

              <div className="carousel-content">
                <ReactResizeDetector handleWidth onResize={handleWindowResize}>
                  {({ width, targetRef }) => (
                    <div ref={targetRef} className="certification-item">
                      <div
                        className="certification-preview"
                        onClick={() =>
                          handleCertificationClick(activeCertification)
                        }
                        role="button"
                        tabIndex={0}
                        aria-label="Open certification preview"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleCertificationClick(activeCertification);
                          }
                        }}
                      >
                        <Document
                          file={activeCertification.pdf}
                          className="d-flex justify-content-center w-100 h-100"
                          options={PDF_DOCUMENT_OPTIONS}
                        >
                          <Page
                            pageNumber={1}
                            width={Math.max(
                              isSmallPhone ? 160 : isMobile ? 200 : 280,
                              Math.min(
                                Math.max(
                                  0,
                                  (width || 500) -
                                    (width <= 480 ? 12 : width <= 768 ? 18 : 24)
                                ),
                                isSmallPhone ? 280 : isMobile ? 350 : 700
                              )
                            )}
                            renderTextLayer={false}
                            renderAnnotationLayer={false}
                          />
                        </Document>
                      </div>
                    </div>
                  )}
                </ReactResizeDetector>
              </div>

              <button
                type="button"
                className="carousel-button carousel-button-next"
                onClick={handleNext}
                aria-label="Next certification"
              >
                <ChevronIcon direction="next" />
              </button>
            </div>

            {CERTIFICATIONS.length > 1 && (
              <div className="cert-carousel-indicators">
                {CERTIFICATIONS.map((cert, index) => (
                  <button
                    key={cert.id}
                    type="button"
                    className={`indicator${
                      index === currentIndex ? " active" : ""
                    }`}
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to certification ${index + 1}`}
                    aria-current={index === currentIndex ? "true" : "false"}
                  />
                ))}
              </div>
            )}
          </Col>
        </Row>
      </div>

      <CertificationModal
        show={showModal}
        onHide={handleCloseModal}
        pdfFile={selectedCertification?.pdf}
      />
    </section>
  );
};

export default Certifications;
