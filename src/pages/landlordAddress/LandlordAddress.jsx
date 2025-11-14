import { useEffect, useRef, useState } from "react";
import Sidebar from "../../layouts/Sidebar";

export const LandlordAddress = () => {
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
            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-lg">
              <div className="flex justify-between items-center">
                <h2 className="font-abeezee font-[400] text-[18px] text-[#13294B] mb-4">
                  Landlord Notice Address
                </h2>
                <button className="cursor-pointer border-1 border-[#00549F] text-[#00549F] px-4 py-1.5 font-abeezee text-[16px] rounded-lg flex items-center gap-2">
                  <i className="fa-solid fa-eye"></i>
                  View
                </button>
              </div>

              <h2 className="font-abeezee font-[400] text-[18px] text-[#13294B] mb-4">
                Version Comparison
              </h2>
              {/* Comparison Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mt-4 mb-7">
                {/* Original Lease */}
                <div className="border-2 border-[#13294B] bg-[#ffffff] rounded-lg p-4">
                  <h2 className="font-abeezee font-[400] text-[18px] mb-4">
                    Original Lease
                  </h2>

                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div
                        key={`original-${field.key}`}
                        className="bg-gray-100 p-4 rounded-lg"
                      >
                        <h3 className="text-[#00549F] font-abeezee font-[400] text-[16px] mb-1">
                          {field.title}
                        </h3>
                        <p
                          ref={(el) => {
                            if (!paragraphRefs.current[index])
                              paragraphRefs.current[index] = [];
                            paragraphRefs.current[index][0] = el;
                          }}
                          className="w-full bg-white border border-gray-300 rounded-lg p-2 text-gray-700 font-abeezee font-[400] text-[16px]"
                        >
                          {originalData[field.key]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amendment 5 Changes */}
                <div className="border-2 border-[#00549F] bg-[#EFF6FF] rounded-lg p-4">
                  <h2 className="font-abeezee font-[400] text-[18px] mb-4">
                    Amendment 5 Changes
                  </h2>

                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div
                        key={`amendment-${field.key}`}
                        className="bg-white p-4 rounded-lg shadow"
                      >
                        <h3 className="text-[#00549F] font-abeezee font-[400] text-[16px] mb-1">
                          {field.title}
                        </h3>
                        <p
                          ref={(el) => {
                            if (!paragraphRefs.current[index])
                              paragraphRefs.current[index] = [];
                            paragraphRefs.current[index][1] = el;
                          }}
                          className="w-full bg-white border border-gray-300 rounded-lg p-2 text-gray-700 font-abeezee font-[400] text-[16px]"
                        >
                          {amendmentData[field.key]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
