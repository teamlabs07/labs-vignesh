import { PDFDownloadLink } from "@react-pdf/renderer";
import CertificatePDF from "./CertificatePDF";
import { FaFileDownload } from "react-icons/fa";

const CertificateDownloadButton = ({ userProfile }) => {
  const name = userProfile?.full_name || "Student";
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <PDFDownloadLink
      document={<CertificatePDF name={name} date={date} />}
      fileName={`AI-Masterclass-Certificate-${name}.pdf`}
    >
      {({ loading }) => (
        <button
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-montserrat font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              Generating Certificate...
            </>
          ) : (
            <>
              <FaFileDownload />
              Download Certificate
            </>
          )}
        </button>
      )}
    </PDFDownloadLink>
  );
};

export default CertificateDownloadButton;
