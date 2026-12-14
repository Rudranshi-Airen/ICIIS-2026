import { Footer, Navbar } from "../components/index.js";
import schedulePdf from "../assets/ICIIS2026_Programme_Schedule.pdf";
import { Download } from "lucide-react";

function Schedule() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-grow inter text-slate-800 py-8 px-4 md:px-12 max-w-[1280px] mx-auto w-full">
        <h1 className="text-2xl md:text-3xl font-bold text-[#0f172a] mb-2">
          Program Schedule
        </h1>
        <p className="text-slate-600 mb-6">
          Official programme schedule for ICIIS 2026 (18–19 December 2026).
        </p>

        <a
          href={schedulePdf}
          target="_blank"
          rel="noreferrer"
          download="ICIIS2026_Programme_Schedule.pdf"
          className="inline-flex items-center w-fit gap-2 hover:bg-blue-200 hover:text-blue-800 bg-[#043A75] text-white px-6 py-3 rounded-full transition-colors"
        >
          <Download className="w-4 h-4" />
          <span className="font-semibold text-sm">Download Program Schedule</span>
        </a>

        <div className="mt-8 border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <iframe
            src={schedulePdf}
            title="ICIIS 2026 Programme Schedule"
            className="w-full h-[75vh] md:h-[85vh]"
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Schedule;
