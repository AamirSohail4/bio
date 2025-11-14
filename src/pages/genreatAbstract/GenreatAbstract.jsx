import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const GenreatAbstract = () => {
  const [progress, setProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const navigate = useNavigate();
  const handleExport = () => {
    setProgress(0);
    setUploadComplete(false);

    let percent = 0;
    const interval = setInterval(() => {
      percent += 10;
      setProgress(percent);
      if (percent >= 100) {
        clearInterval(interval);
        setUploadComplete(true);
      }
    }, 300);
  };

  const handleNewDocumentClick = () => {
    navigate("/home");
  };
  return (
    <>
      <div className="bg-[#F9FAFB] px-4 sm:px-10 lg:px-20 mx-auto">
        <div className="flex items-center justify-between py-5 flex-wrap gap-4">
          <h3 className="text-[#13294B] font-[400] text-[24px] leading-[24px] font-abeezee">
            REL Lease Abstract - Tracking Portal
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 ">
          {/* Sidebar */}

          {/* Main Content */}
          <main className="lg:col-span-12">
            <div className="w-full bg-white shadow-md border border-gray-300 rounded-lg p-6 md:p-8 mb-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-40">
                <div className="w-full">
                  {/* Document Type */}
                  <div>
                    <label className="block mb-3 text-[16px] font-abeezee font-[400] text-[#374151]">
                      Select Property
                    </label>
                    <div className="relative">
                      <select className="w-full mt-1 px-6 py-3 border rounded-md border-[#E5E7EB] text-[#374151] bg-white text-[16px] cursor-pointer leading-[24px] appearance-none font-abeezee font-[400]">
                        <option className="py-3">
                          LA-2024-001 - 123 Business Park
                        </option>
                      </select>
                      {/* Custom Dropdown Icon */}
                      <div className="absolute inset-y-0 right-0 lg:right-4 md:right-4 flex items-center pointer-events-none">
                        <svg
                          className="w-6 h-6 text-gray-500"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-[#9CA3AF] mt-5">
                    <span className="text-lg">
                      <span className="icon-[flat-color-icons--info]" />
                    </span>
                    <span className="font-abeezee font-[400] text-[16px]">
                      Currently viewing lease details for LA-2024-001
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Original Documents */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-abeezee font-[400] text-[18px] mb-4">
              Original Documents
            </h2>
            <div className="space-y-4">
              {[
                { title: "Original Lease", date: "Jan 1, 2023" },
                { title: "Amendment 1", date: "Mar 15, 2023" },
                { title: "Amendment 2", date: "Jun 1, 2023" },
              ].map((doc, index) => (
                <div
                  key={index}
                  className="p-4 bg-[#f8f9fb] rounded-lg flex justify-between items-center"
                >
                  <div>
                    <p className="font-abeezee font-[400] text-[16px]">
                      {doc.title}
                    </p>
                    <p className="font-abeezee font-[400] text-[16px] text-gray-500">
                      {doc.date}
                    </p>
                  </div>
                  <span className="text-blue-500">📄</span>
                </div>
              ))}
            </div>
          </div>

          {/* Generation Options */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-abeezee font-[400] text-[18px] mb-4">
              Generation Options
            </h2>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <p className="font-abeezee font-[400] text-[16px] mb-2">
                Include Documents:
              </p>
              <label className="block">
                <input type="checkbox" className="mr-2" /> Original Lease
              </label>
              <label className="block">
                <input type="checkbox" className="mr-2" /> All Amendments
              </label>
              <label className="block">
                <input type="checkbox" className="mr-2" /> AI Summaries
              </label>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="font-abeezee font-[400] text-[16px] mb-2">
                Format Options:
              </p>
              <label className="block">
                <input type="checkbox" className="mr-2" /> Include Hyperlinks
              </label>
              <label className="block">
                <input type="checkbox" className="mr-2" /> Table of Contents
              </label>
              <label className="block">
                <input type="checkbox" className="mr-2" /> Section Bookmarks
              </label>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-abeezee font-[400] text-[18px] mb-4">
              Preview
            </h2>
            <div className="border-2 border-dashed border-gray-300 h-48 flex items-center justify-center bg-[#f2f4f5] text-[#6a727f] rounded-lg">
              Preview will appear here
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            className="bg-[#00549F] text-white px-6 py-2 rounded-lg flex items-center gap-2"
            onClick={handleExport}
          >
            <span
              className="icon-[fa6-solid--wand-magic-sparkles]"
              style={{ color: "#fff" }}
            ></span>
            Generate
          </button>
          <button className="border px-6 py-2 rounded-lg flex items-center gap-2">
            <i className="fa-regular fa-eye"></i> Preview
          </button>
        </div>
        {/* Progress Section */}
        {progress > 0 && (
          <div className="w-full">
            <div className="bg-white p-6 rounded-lg shadow w-full">
              <h2 className="font-abeezee font-[400] text-[18px] mb-4">
                Generation Status
              </h2>

              <div className="bg-[#EFF6FF] text-[#00549F] font-abeezee font-[400] text-[16px] inline-block px-6 py-3 rounded-full text-center mb-2">
                Processing {progress}% Complete
              </div>

              <div className="w-full bg-[#E5E7EB] h-4 rounded-lg">
                <div
                  className="bg-[#00549F] h-4 rounded-lg transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
