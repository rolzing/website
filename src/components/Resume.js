import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { Document, Page } from "react-pdf";
import ReactResizeDetector from "react-resize-detector";
import resumePdf from "../Assets/Ricardo-Lopez-Resume.pdf";
import { PDF_DOCUMENT_OPTIONS } from "../config/pdfConfig";

const DownloadIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="17"
    height="17"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const DownloadCvButton = () => (
  <a
    href={resumePdf}
    target="_blank"
    rel="noopener noreferrer"
    className="apple-cta-btn"
  >
    <DownloadIcon />
    <span>Download CV</span>
  </a>
);

const Resume = () => {
  const [numPages, setNumPages] = useState(null);

  return (
    <section id="resume">
      <div
        className="col-md-12"
        style={{ paddingTop: "32px", paddingBottom: "40px" }}
      >
        <Row className="justify-content-center">
          <Col xs="auto">
            <h2 className="section-title m-0">Resume</h2>
          </Col>
        </Row>

        <Row className="justify-content-center" style={{ marginTop: "24px" }}>
          <Col xs="auto">
            <DownloadCvButton />
          </Col>
        </Row>

        <Row className="justify-content-center" style={{ marginTop: "24px" }}>
          <Col xs={12} md={10} lg={8}>
            <ReactResizeDetector handleWidth>
              {({ width, targetRef }) => (
                <div ref={targetRef} className="pdf-frame">
                  <Document
                    file={resumePdf}
                    className="d-flex flex-column justify-content-center w-100"
                    options={PDF_DOCUMENT_OPTIONS}
                    onLoadSuccess={({ numPages: total }) =>
                      setNumPages(total)
                    }
                    loading=""
                  >
                    {Array.from({ length: numPages || 1 }, (_, index) => (
                      <Page
                        key={`page-${index + 1}`}
                        pageNumber={index + 1}
                        width={Math.max(280, Math.min(width || 600, 900))}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                    ))}
                  </Document>
                </div>
              )}
            </ReactResizeDetector>
          </Col>
        </Row>

        <Row className="justify-content-center" style={{ marginTop: "24px" }}>
          <Col xs="auto">
            <DownloadCvButton />
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default Resume;
