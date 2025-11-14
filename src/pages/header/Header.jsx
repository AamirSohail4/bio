import { useEffect, useRef, useState } from "react";
import Sidebar from "../../layouts/Sidebar";
import { FaBeer } from "react-icons/fa";

export const Header = () => {
  const [heights, setHeights] = useState([]);
  // Create refs for each corresponding paragraph pair
  const paragraphRefs = useRef([]);
  const sections = [
    "Premises",
    "Alterations",
    "Expansion and Contraction Rights",
    "Other Special Circumstances",
    "Relocation Rights",
  ];
  // Effect to equalize heights of corresponding paragraphs
  useEffect(() => {
    const equalizeParagraphHeights = () => {
      paragraphRefs.current.forEach(([originalParaRef, amendmentParaRef]) => {
        if (originalParaRef && amendmentParaRef) {
          // Reset heights first to get accurate measurements
          originalParaRef.style.minHeight = "";
          amendmentParaRef.style.minHeight = "";

          // Get the natural heights of the paragraphs
          const originalHeight = originalParaRef.offsetHeight;
          const amendmentHeight = amendmentParaRef.offsetHeight;

          // Set both to the maximum height
          const maxHeight = Math.max(originalHeight, amendmentHeight);
          originalParaRef.style.minHeight = `${maxHeight}px`;
          amendmentParaRef.style.minHeight = `${maxHeight}px`;
        }
      });
    };

    equalizeParagraphHeights();
    window.addEventListener("resize", equalizeParagraphHeights);

    return () => {
      window.removeEventListener("resize", equalizeParagraphHeights);
    };
  }, []);

  // Field data
  const originalData = {
    premises:
      "PREMISES: A portion of the third (3rd) floor of the Building, as depicted on Appendix A attached hereto.",
    alterations: "Document Data",
    expansion: "Document Data",
    specialCircumstances: "Document Data",
    relocation: "Document Data",
  };

  const amendmentData = {
    premises:
      "PREMISES: Expanded to include adjacent space on the third floor.",
    alterations: "Alterations Changes",
    expansion: "Expansion and Contraction Rights Changes",
    specialCircumstances: "Other Special Circumstances Changes",
    relocation: "Relocation Rights Changes",
  };

  // Field configuration
  const fields = [
    { key: "premises", title: "Premises" },
    { key: "alterations", title: "Alterations" },
    { key: "expansion", title: "Expansion and Contraction Rights" },
    { key: "specialCircumstances", title: "Other Special Circumstances" },
    { key: "relocation", title: "Relocation Rights" },
  ];
  const leftRefs = useRef([]);
  const rightRefs = useRef([]);

  useEffect(() => {
    const newHeights = sections.map((_, i) => {
      const leftHeight = leftRefs.current[i]?.offsetHeight || 0;
      const rightHeight = rightRefs.current[i]?.offsetHeight || 0;
      return Math.max(leftHeight, rightHeight);
    });
    setHeights(newHeights);
  }, []);

  return (
    <div className="bg-[#F9FAFB] w-full px-4 md:px-12 lg:px-10 xl:px-10 flex justify-center min-h-screen">
      <div className="w-full py-5 flex flex-col">
        {/* Title */}
        <h3 className="text-[#13294B] text-[22px] md:text-[24px] leading-[24px] font-[400] font-abeezee pt-4 pb-6 p-12 text-center md:text-left">
          REL Lease Abstract - Abstract Review | LA - Lyndra - Lease 1 (2).pdf
        </h3>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pl-[40px]">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="lg:col-span-10">
            <div className="w-full bg-white shadow-md border border-gray-300 rounded-lg p-6 md:p-8 mb-5">
              {/* Content remains the same */}
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="font-abeezee font-[400] text-[24px] text-[#13294B] mb-4">
                  Right of First Offer (ROFO)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className=" font-[400] font-abeezee text-[18px] border border-gray-200 rounded-lg p-4 bg-[#white]  mb-5 py-5 ">
                      Original
                    </div>
                    <div className="border border-gray-200 rounded-lg p-4 bg-[#white] shadow-sm">
                      <blockquote className="border-l-4 border-gray-300 pl-4 text-gray-700 text-sm leading-relaxed">
                        The purpose of this document is to outline the
                        requirements for the Document Management System. <br />
                        This system will help organizations manage their
                        documents efficiently, with features for version
                        control, review, and collaboration.
                      </blockquote>
                    </div>
                  </div>

                  <div>
                    <div className="font-[400] font-abeezee text-[18px] border border-gray-200 rounded-lg p-4 bg-[#white]  mb-5 py-5">
                      AI Generated
                    </div>
                    <div className="border border-gray-200 rounded-lg p-4 bg-[#white] shadow-sm">
                      <blockquote className="border-l-4 border-gray-300 pl-4 text-gray-700 text-sm leading-relaxed">
                        The purpose of this document is to outline the
                        requirements for the Document Management System. <br />
                        This system will help organizations manage their
                        documents efficiently, with features for version
                        control, review, and collaboration. <br />
                        <span className="bg-yellow-100">
                          Additional features include document tracking and
                          audit trails.
                        </span>
                      </blockquote>
                    </div>
                  </div>

                  <div>
                    <div className="font-[400] font-abeezee text-[18px] border border-gray-200 rounded-lg p-4 bg-[#white]  mb-5 py-5">
                      Reviewed
                    </div>
                    <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm max-h-60 overflow-y-auto">
                      <blockquote className="border-l-4 border-gray-300 pl-4 text-gray-700 text-sm leading-relaxed">
                        The purpose of this document is to outline the
                        requirements for the Document Management System. <br />
                        This system will help organizations manage their
                        documents efficiently, with features for version This
                        system will help organizations manage their documents
                        efficiently, with features for version This system will
                        help organizations manage their documents efficiently,
                        with features for version This system will help
                        organizations manage their documents efficiently, with
                        features for version control, review, and collaboration.{" "}
                        <br />
                        <span className="bg-yellow-100">
                          Additional features include document tracking and
                          audit trails.
                        </span>
                      </blockquote>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Buttons */}
            <div className="w-full flex flex-wrap gap-5 justify-end pr-4 md:pr-12 lg:pr-10 xl:pr-10">
              <div className="bg-white rounded-lg shadow-md border border-gray-300 px-6 py-4 mt-8 flex flex-col md:flex-row w-full md:w-auto justify-end space-y-4 md:space-y-0 md:space-x-4">
                <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition w-full md:w-auto">
                  Previous
                </button>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full md:w-auto">
                  Next
                </button>
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition w-full md:w-auto">
                  Finish
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
