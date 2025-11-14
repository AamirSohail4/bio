import { Icon } from "@iconify/react";
import { useState } from "react";

export const Export = () => {
  const [progress, setProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [isExportClicked, setIsExportClicked] = useState(false);

  const handleExport = () => {
    setProgress(0);
    setIsExportClicked(true);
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

  return (
    <>
      <div className=" flex flex-col items-center bg-[#F9FAFB] px-4 sm:px-10 mt-10">
        <div className="flex items-center justify-between py-5 flex-wrap gap-4 mb-10">
          <h3 className="text-[#13294B] font-[400] text-[24px] leading-[24px] font-abeezee">
            REL Lease Abstract - Export
          </h3>
        </div>

        <div className="bg-white p-4 rounded shadow w-full max-w-sm mb-6 pb-20 mx-auto">
          <h2 className="text-[18px] font-[400] font-abeezee text-gray-700 mb-4">
            Generation Options
          </h2>

          <div className="bg-blue-50 p-4 rounded mb-4">
            <p className="text-[16px] font-[400] font-abeezee text-gray-700 mb-2 cursor-pointer ">
              Include Documents:
            </p>
            <label className="block text-sm text-gray-700 mb-1 cursor-pointer">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              Original Lease
            </label>
            <label className="block text-sm text-gray-700 mb-1 cursor-pointer">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              All Amendments
            </label>
            <label className="block text-sm text-gray-700 cursor-pointer">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              All Summaries
            </label>
          </div>

          <div className="bg-blue-50 p-4 rounded">
            <p className="text-[16px] font-[400] font-abeezee text-gray-700 mb-2 cursor-pointer">
              Format Options:
            </p>
            <label className="block text-sm text-gray-700 mb-1 cursor-pointer">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              Include Hyperlinks
            </label>
            <label className="block text-sm text-gray-700 mb-1 cursor-pointer">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              Table of Contents
            </label>
            <label className="block text-sm text-gray-700 cursor-pointer">
              <input type="checkbox" className="mr-2 cursor-pointer" />
              Section Bookmarks
            </label>
          </div>
        </div>

        {/* Export Button */}
        {!isExportClicked && (
          <button
            onClick={handleExport}
            className="bg-[#00549F] text-white px-6 py-2 rounded hover:bg-blue-800 flex items-center gap-2 cursor-pointer"
          >
            <Icon
              icon="mdi:magic"
              className="text-white w-[27px] h-[28px] cursor-pointer"
            />
            Export
          </button>
        )}

        {/* Export Ready Message */}
        {uploadComplete && (
          <div className="w-full max-w-xl mt-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[#F0FFF4] border border-green-200 text-green-800 px-5 py-4 rounded-lg shadow-sm w-full mb-4">
              <div className="flex flex-col">
                <p className="flex items-center mb-2">
                  <i className="fa-solid fa-circle-check text-green-600 mr-2"></i>
                  Export ready!
                </p>
              </div>

              <button className="mt-4 md:mt-0 bg-[#DC2626] text-white h-[40px] w-[198px] rounded-md shadow font-abeezee text-[14px] font-[400] cursor-pointer">
                Download
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Progress Section */}
      {progress > 0 && progress < 100 && (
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
    </>
  );
};
