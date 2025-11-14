import Sidebar from "../../layouts/Sidebar";

export const ExecutionDate = () => {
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
              <div className="p-2 md:p-6 lg:p-6 bg-white min-h-screen">
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-abeezee font-[400] text-[18px]">
                    Execution Date
                  </h2>
                  <button className="border border-[#00549F] text-[#00549F] px-4 py-1.5 font-abeezee text-[16px] font-[400] rounded-lg flex items-center gap-2 cursor-pointer">
                    <i className="fa-solid fa-pen-to-square fa-sm"></i> Edit
                  </button>
                </div>

                {/* Version Comparison */}
                <h3 className="font-abeezee font-[400] text-[18px] mb-3">
                  Version Comparison
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mb-6">
                  {/* Original Lease */}
                  <div className="border border-gray-400 p-4 rounded-lg bg-white">
                    <h4 className="text-[#13294B] font-abeezee font-[400] text-[18px] p-2">
                      Original Lease
                    </h4>
                    <div className="bg-[#F9FAFB] p-5 rounded">
                      <label className="block font-abeezee font-[400] text-[18px] text-[#00549F] mt-2 mb-1">
                        Execution Date
                      </label>
                      <p className="w-full bg-white border border-gray-300 rounded-lg p-2 text-gray-700 text-sm">
                        09/21/2024
                      </p>
                    </div>
                  </div>

                  {/* Amendment 5 Changes */}
                  <div className="border border-[#00549F] p-4 rounded-lg bg-gradient-to-r from-[#F9FAFB] to-[#EFF6FF]">
                    <h4 className="text-[#13294B] font-abeezee font-[400] text-[18px] p-2">
                      Amendment 5 Changes
                    </h4>
                    <div className="bg-white p-5 rounded">
                      <label className="block text-sm font-abeezee font-[400] text-[16px] text-[#00549F] mt-2 mb-1">
                        Execution Date
                      </label>
                      <p className="w-full bg-white border border-gray-300 rounded-lg p-2 text-gray-400 font-abeezee font-[400] text-[16px] text-sm">
                        Execution Date Changes
                      </p>
                    </div>
                  </div>
                </div>

                {/* AI Summary */}
                <div className="border border-gray-300 bg-gradient-to-r from-[#F9FAFB] to-[#EFF6FF] p-4 rounded-lg shadow-sm mb-5">
                  <div className="flex flex-wrap items-center space-x-2 mb-2">
                    <div className="bg-blue-700 text-white p-2 rounded-full">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 10.5v6M7.5 6v10.5m4.5-7.5v7.5m4.5-4.5v4.5m4.5-7.5v7.5"
                        />
                      </svg>
                    </div>
                    <h4 className="text-[#00549F] font-semibold text-lg">
                      AI Summary
                    </h4>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-gray-200">
                    <div className="flex flex-wrap gap-5 justify-between items-center mb-5">
                      <label className="text-blue-600 font-semibold text-sm">
                        Execution Date
                      </label>
                      <div className="flex items-center space-x-2">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                            defaultChecked
                          />
                          <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-[#00549F] relative transition-all">
                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                          </div>
                        </label>
                        <span className="text-sm text-gray-600">
                          AI Assistant
                        </span>
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 text-[#00549F] border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-600">Search</span>
                      </div>
                    </div>

                    <input
                      type="text"
                      className="w-full bg-white border border-gray-300 rounded-lg p-2 text-gray-600 text-sm"
                      value="09/21/2024"
                      readOnly
                    />
                  </div>
                </div>

                {/* Related Sections */}
                <h3 className="font-abeezee font-[400] text-[18px] mb-3">
                  Related Sections
                </h3>
                <div className="flex flex-wrap gap-5 space-x-3 mb-6">
                  <button className="bg-[#E5E7EB] px-4 py-2 rounded-lg text-[#00549F] text-sm">
                    10. Term →
                  </button>
                  <button className="bg-[#E5E7EB] px-4 py-2 rounded-lg text-[#00549F] text-sm">
                    11. Rent Commencement Date →
                  </button>
                  <button className="bg-[#E5E7EB] px-4 py-2 rounded-lg text-[#00549F] text-sm">
                    12. Base Rent →
                  </button>
                </div>

                {/* Final Summary */}
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-900 to-blue-700 text-white">
                  <div className="flex justify-between items-center">
                    <h4 className="font-abeezee font-[400] text-[18px]">
                      Final Summary
                    </h4>
                    <button className="bg-white text-[#00549F] font-abeezee font-[400] text-[16px] px-3 py-1 rounded-lg text-sm">
                      <i className="fa-solid fa-download mr-2"></i>
                      AI Summary
                    </button>
                  </div>
                  <div className="bg-white p-5 mt-5 rounded-lg">
                    <label className="text-black block font-abeezee font-[400] text-[16px] mt-2">
                      Execution Date Final Summary
                    </label>
                    <input
                      type="text"
                      className="w-full bg-white border border-gray-300 rounded-lg p-2 text-gray-600 text-sm mt-2 mb-6"
                      placeholder="Enter Execution Date Final Summary"
                    />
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
