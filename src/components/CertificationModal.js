import React from "react";
import { Modal } from "react-bootstrap";
import { Document, Page } from "react-pdf";
import ReactResizeDetector from "react-resize-detector";
import { PDF_DOCUMENT_OPTIONS } from "../config/pdfConfig";

const CertificationModal = ({ show, onHide, pdfFile }) => {
  return (
    <Modal
      show={show}
      onHide={onHide}
      size="xl"
      centered
      className="certification-modal"
    >
      <Modal.Body className="certification-modal__body">
        <button
          type="button"
          className="certification-modal__close"
          onClick={onHide}
          aria-label="Close certification preview"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <ReactResizeDetector handleWidth>
          {({ width, targetRef }) => (
            <div ref={targetRef} className="w-100">
              <Document
                file={pdfFile}
                className="d-flex justify-content-center w-100"
                options={PDF_DOCUMENT_OPTIONS}
              >
                <Page
                  pageNumber={1}
                  width={Math.max(300, Math.min(width || 700, 1000))}
                  renderTextLayer={false}
                  renderAnnotationLayer={false}
                />
              </Document>
            </div>
          )}
        </ReactResizeDetector>
      </Modal.Body>
    </Modal>
  );
};

export default CertificationModal;
