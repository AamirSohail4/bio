import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const AmendmentsHistory = () => {
  const [openAmendment, setOpenAmendment] = useState(null);
  const navigate = useNavigate();
  const toggleAmendment = (id) => {
    setOpenAmendment(openAmendment === id ? null : id);
  };
  const amendments = [
    {
      id: 1,
      title: "Amendment 1",
      date: "Jan 15, 2023",
      summary: "Initial terms and conditions",
      details:
        "**Details:** Established the initial contract terms including payment schedules, deliverables, and termination clauses.",
    },
    {
      id: 2,
      title: "Amendment 2",
      date: "Mar 22, 2023",
      summary: "Scope expansion",
      details:
        "**Details:** Added three new deliverables to the original scope of work and adjusted the payment schedule accordingly.",
    },
    {
      id: 3,
      title: "Amendment 3",
      date: "Jun 5, 2023",
      summary: "Pricing adjustment",
      details:
        "**Details:** Revised pricing structure to account for increased material costs, with a 7.5% increase across all line items.",
    },
    {
      id: 4,
      title: "Amendment 4",
      date: "Sep 18, 2023",
      summary: "Term extension",
      details:
        "**Details:** Extended the contract term by 6 months with option for further extension upon mutual agreement.",
    },
    {
      id: 5,
      title: "Amendment 5",
      date: "Dec 1, 2023",
      summary: "Compliance updates",
      details:
        "**Details:** Updated terms to comply with new industry regulations, including data privacy and security requirements.",
    },
  ];
  const handleNewDocumentClick = () => {
    navigate("/leaseDocument");
  };
  const handleExportDocumentClick = () => {
    navigate("/export");
  };

  return (
    <>
      <div className="bg-[#F9FAFB] w-full px-3 md:px-24 lg:px-84 xl:px-84 flex">
        <div className="w-full py-5 flex-wrap gap-4">
          {/* <!-- Left: Title --> */}

          <h3 className="text-[#13294B] font-[400] text-[24px] md:text-[24px] leading-[24px] font-abeezee pt-4 pb-12">
            REL Lease Abstract - Lease Home
          </h3>

          <div className="w-full bg-white border border-gray-300 rounded-lg p-10 shadow-sm mb-5 hidden lg:block md:block">
            {/* <!-- Lease Title --> */}
            <h3 className="text-[#13294B] ext-[18px] font-abeezee font-[400]">
              Original Lease
              <span className="text-[#13294B]">LA-2024-001</span>
            </h3>

            {/* <!-- Tenant & Property Section --> */}
            <div className="flex justify mt-3">
              <div>
                <p className="text-[##6b7280] mt-4">Tenant</p>
                <p className="mt-4 text-[#071324] text-[16px] font-abeezee font-[400]">
                  Sample Corp
                </p>
              </div>
              <div>
                <p className="text-gray-800 px-80 mt-4">Property</p>
                <p className="px-80 mt-4 text-[#071324] text-[16px] font-abeezee font-[400]">
                  123 Business Park
                </p>
              </div>
            </div>

            {/* <!-- Execution Date & Term --> */}
            <p className="text-[#364150] mt-3">
              <span className="font-abeezee text-[16px] font-[400]">
                Execution Date:
              </span>
              Jan 1, 2023
            </p>
            <p className="text-[#364150] mt-4 bt-4">
              <span className="">Term:</span> 10 years |
              <span className="font-abeezee text-[16px] font-[400]">
                Initial Space:
              </span>
              10,000 sqft
            </p>

            {/* <!-- Buttons --> */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleExportDocumentClick}
                className="cursor-pointer border border-gray-400 text-[#000000] w-[116.69px] h-[42px] rounded-md shadow-md font-abeezee text-[16px] font-[400]"
              >
                Export PDF
              </button>
            </div>
          </div>
          {/* for lg screen  */}

          <div className="w-full bg-white border border-gray-300 rounded-lg p-6 md:p-10 shadow-sm mb-5 md:hidden lg:hidden ">
            {/* Lease Title */}
            <h3 className="text-[#13294B] text-[18px] font-abeezee font-[400]">
              Original Lease -{" "}
              <span className="text-[#13294B]">LA-2024-001</span>
            </h3>

            {/* Tenant & Property Section */}
            <div className="flex flex-col md:flex-row justify-between mt-4 gap-6">
              <div>
                <p className="text-[#6b7280] text-sm">Tenant</p>
                <p className="mt-1 text-[#071324] text-[16px] font-abeezee font-[400]">
                  Sample Corp
                </p>
              </div>
              <div>
                <p className="text-[#6b7280] text-sm">Property</p>
                <p className="mt-1 text-[#071324] text-[16px] font-abeezee font-[400]">
                  123 Business Park
                </p>
              </div>
            </div>

            {/* Execution Date & Term */}
            <p className="text-[#364150] mt-4 text-[15px]">
              <span className="font-abeezee font-[400]">Execution Date:</span>{" "}
              Jan 1, 2023
            </p>
            <p className="text-[#364150] mt-2 text-[15px]">
              <span className="font-abeezee font-[400]">Term:</span> 10 years |{" "}
              <span className="font-abeezee font-[400]">Initial Space:</span>{" "}
              10,000 sqft
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mt-5">
              <button className="cursor-pointer border border-gray-400 text-[#000000] px-4 py-2 rounded-md shadow-md font-abeezee text-[16px] font-[400]">
                Export PDF
              </button>
            </div>
          </div>

          {/* //lower_below Section drowpdown */}
          <div className="w-full bg-white border border-gray-300 rounded-lg p-5 shadow-sm mb-5">
            <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center mb-4 gap-4">
              <h3 className="text-[#13294B] text-[18px] font-abeezee font-[400]">
                Amendments History
              </h3>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  className="cursor-pointer bg-[#3A9F00] text-white h-[40px] px-5 rounded-md shadow-md text-[16px] font-abeezee font-[400]"
                  onClick={handleExportDocumentClick}
                >
                  Export All Documents
                </button>
                <button
                  className="cursor-pointer bg-[#00549F] text-white px-4 py-2 rounded-md shadow-md text-[16px] font-abeezee font-[400]"
                  onClick={handleNewDocumentClick}
                >
                  Add Amendments
                </button>
              </div>
            </div>

            <div className="relative border-l-2 border-gray-300 pl-4">
              {amendments.map((amendment) => (
                <div key={amendment.id} className="relative mb-4">
                  {/* Timeline Dot */}
                  <div className="absolute -left-6 top-0 w-3 h-3 bg-[#00549F] rounded-full"></div>

                  {/* Main Container */}
                  <div
                    className={`border border-gray-200 rounded-lg p-6 shadow-sm transition-all duration-300 ${
                      openAmendment === amendment.id
                        ? "bg-[#EFF6FF]"
                        : "bg-white"
                    }`}
                  >
                    <h4 className="text-[#13294B] text-[16px] font-abeezee font-[400] mb-5">
                      {amendment.title}
                    </h4>
                    <p className="text-[#13294B] text-[16px] font-abeezee font-[400] mb-5">
                      Date: {amendment.date}
                    </p>

                    {/* Initial Summary (Visible when collapsed) */}
                    {openAmendment !== amendment.id && (
                      <div
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() => toggleAmendment(amendment.id)}
                      >
                        <p className="text-[16px] font-[400] text-[#9CA3AF]">
                          {amendment.summary} (Click to expand)
                        </p>
                        <svg
                          className="w-5 h-5 transition-transform duration-200 text-[#13294B] cursor-pointer"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          ></path>
                        </svg>
                      </div>
                    )}

                    {/* Expanded Content (Visible when open) */}
                    {openAmendment === amendment.id && (
                      <div className="mt-2 p-3 rounded-md transition-all duration-300">
                        <div className="flex justify-between items-center cursor-pointer">
                          <p className="text-[16px] bg-white p-14 rounded-lg font-[400] text-black">
                            {amendment.details}
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-4 justify-between center">
                          <div className="flex gap-3 mt-4">
                            <button className="border border-gray-300 h-[42px] w-[80.25px] rounded-md text-[#000000]">
                              Export
                            </button>
                            <button className="border border-gray-300 w-[142px] h-[42px] rounded-md text-[#000000]">
                              Review
                            </button>
                          </div>
                          <div className="box">
                            <svg
                              onClick={() => toggleAmendment(amendment.id)}
                              className="w-5 h-5 transition-transform duration-200 text-[#13294B] cursor-pointer rotate-180"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 9l-7 7-7-7"
                              ></path>
                            </svg>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
