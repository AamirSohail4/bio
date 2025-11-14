import { useEffect, useRef, useState } from "react";
import Sidebar from "../../layouts/Sidebar";
import { FaBeer } from "react-icons/fa";

export const Premises = () => {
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
            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-lg">
              <div className="flex justify-between items-center">
                <h2 className="font-abeezee font-[400] text-[18px] text-[#13294B] mb-4">
                  Premises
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
              {/* <!-- AI Summary Section --> */}
              <div className="flex flex-col md:flex-row gap-4 md:p-4 lg:p-4 bg-gray-100">
                {/* Left Section */}
                <div className="flex-1 bg-[#EFF6FF] p-4 rounded shadow">
                  <div className="flex flex-wrap justify-between gap-3 items-center mb-4">
                    <h2 className="font-abeezee text-[16px] font-[400]">
                      <i className="fa-solid fa-crosshairs mr-1"></i> AI Summary
                    </h2>
                    <button className="bg-[#00549F] text-white px-3 h-[36px] w-[136px] rounded font-abeezee text-[16px] font-[400]">
                      <i
                        className="fa-solid fa-file-arrow-down mr-1"
                        style={{ width: "16px", height: "6px" }}
                      ></i>
                      Mark Final
                    </button>
                  </div>
                  {sections.map((title, i) => (
                    <div
                      key={title}
                      ref={(el) => (leftRefs.current[i] = el)}
                      style={{
                        height: heights[i] ? `${heights[i]}px` : "auto",
                      }}
                      className="mb-4 p-3 rounded bg-white"
                    >
                      <div className="flex flex-wrap gap-3 justify-between items-center mb-2 font-abeezee text-[16px] font-[400]">
                        <span className="font-abeezee text-[16px] font-[400]">
                          {title}
                        </span>
                        <div className="flex items-center space-x-3">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="hidden peer" />
                            <div className="w-10 h-5 bg-gray-300 rounded-full relative peer-checked:bg-[#00549F] transition">
                              <div className="dot absolute left-1 top-1 bg-white w-3.5 h-3.5 rounded-full peer-checked:translate-x-5 transition"></div>
                            </div>
                            <span className="text-xs text-gray-600">
                              AI Assistant
                            </span>
                          </label>
                          <input
                            type="checkbox"
                            className="form-checkbox text-[#00549F] cursor-pointer"
                          />
                          <span className="text-xs text-gray-600">Search</span>
                        </div>
                      </div>
                      <textarea
                        className="w-full p-2 text-[16px] font-[400] border rounded border-[#E5E7EB] text-[#374151] placeholder:text-[#ADAEBC] max-h-[200px] overflow-auto"
                        placeholder="Abstract Data"
                        defaultValue={
                          title === "Premises"
                            ? "PREMISES: A portion of the third (3rd) floor of the Building, as depicted on Appendix A attached hereto."
                            : ""
                        }
                        rows={3}
                      />
                    </div>
                  ))}
                </div>

                {/* Right Section */}
                <div className="flex-1 bg-gradient-to-b from-blue-900 to-blue-600 text-white p-4 rounded shadow">
                  <h2 className="font-abeezee text-[16px] font-[400] mb-4">
                    Final Summary
                  </h2>
                  {sections.map((title, i) => (
                    <div
                      key={title}
                      ref={(el) => (rightRefs.current[i] = el)}
                      style={{
                        height: heights[i] ? `${heights[i]}px` : "auto",
                      }}
                      className="mb-4 bg-white text-[#00549F] p-3 rounded"
                    >
                      <label className="font-abeezee text-[16px] font-[400] block mb-2">
                        {title} Final Summary
                      </label>
                      <textarea
                        className="w-full p-2 text-sm text-[#ADAEBC] border border-[#E5E7EB] rounded"
                        placeholder={`${title} Final Summary`}
                        rows={3}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
