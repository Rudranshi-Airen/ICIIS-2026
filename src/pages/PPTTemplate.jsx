import { Footer, Navbar } from "../components/index.js";
import pptTemplate from "../assets/ICIIS2026_PPT_Template.pdf";
import { Download } from "lucide-react";

function PPTTemplate() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow inter text-slate-800 py-8 px-4 md:px-12 max-w-[1280px] mx-auto w-full">
        <h1 className="text-2xl md:text-3xl font-bold text-[#0f172a] mb-2">
          PPT Template
        </h1>
        <p className="text-slate-600 mb-6">
          Presentation template for ICIIS 2026 oral presentations.
        </p>

        <a
          href={pptTemplate}
          target="_blank"
          rel="noreferrer"
          download="ICIIS2026_PPT_Template.pdf"
          className="inline-flex items-center w-fit gap-2 hover:bg-blue-200 hover:text-blue-800 bg-[#043A75] text-white px-6 py-3 rounded-full transition-colors"
        >
          <Download className="w-4 h-4" />
          <span className="font-semibold text-sm">Download PPT Template</span>
        </a>

        <div className="mt-8 border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <iframe
            src={pptTemplate}
            title="ICIIS 2026 PPT Template"
            className="w-full h-[75vh] md:h-[85vh]"
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default PPTTemplate;
