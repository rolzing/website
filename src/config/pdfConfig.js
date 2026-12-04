import { pdfjs } from "react-pdf";

const PDFJS_VERSION = "2.12.313";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/pdf.worker.min.js`;

export const PDF_DOCUMENT_OPTIONS = Object.freeze({
  cMapUrl: `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/cmaps/`,
  cMapPacked: true,
});
