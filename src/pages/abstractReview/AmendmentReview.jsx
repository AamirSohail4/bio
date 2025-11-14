import { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Sidebar from "../../layouts/Sidebar";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";

export const AmendmentReview = () => {
  const navigate = useNavigate();
  const [reviewedText, setReviewedText] = useState(
    `The purpose of this document is to outline the requirements for the Document Management System. <br />
     This system will help organizations manage their documents efficiently, with features for version control, review, and collaboration. <br />
     <span className="bg-yellow-100">Additional features include document tracking and audit trails.</span>
     The purpose of this document is to outline the requirements for the Document Management System. <br />
     This system will help organizations manage their documents efficiently, with features for version control, review, and collaboration. <br />
     <span className="bg-yellow-100">Additional features include document tracking and audit trails.</span>`
  );

  const modules = {
    toolbar: [
      ["bold", "italic", "underline"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["clean"],
    ],
  };
  const handleNewDocumentClick = () => {
    navigate("/home");
  };
  return (
    <div className="bg-[#F9FAFB] w-full px-4 md:px-12 lg:px-10 xl:px-10 flex justify-center min-h-screen">
      <div className="w-full py-5 flex flex-col">
        {/* Title */}
        <h3 className="text-[#13294B] text-[22px] md:text-[24px] leading-[24px] font-[400] font-abeezee pt-4 pb-6 p-12 text-center md:text-left">
          REL Lease Abstract - Abstract Review | Lyndra - Lease 1 (2).pdf
        </h3>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pl-[40px]">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="lg:col-span-10">
            <div className="w-full bg-white shadow-md border border-gray-300 rounded-lg p-6 md:p-8 mb-5">
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="font-abeezee font-[400] text-[24px] text-[#13294B] mb-4">
                  Amendment Section
                </h2>
                <div className="grid grid-cols-1">
                  <div>
                    <p>
                      The purpose of this document is to outline the
                      requirements for the Document Management System. This
                      system will help organizations manage their documents
                      efficiently, with features for version control, review,
                      and collaboration.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full bg-white shadow-md border border-gray-300 rounded-lg p-6 md:p-8 mb-5">
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="font-abeezee font-[400] text-[24px] text-[#13294B] mb-4">
                  Right of First Offer (ROFO)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Original */}
                  <div>
                    <div className="font-[400] font-abeezee text-[18px] border border-gray-200 rounded-lg p-4 bg-[#white] mb-5 py-5">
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

                  {/* AI Generated */}
                  <div>
                    <div className="font-[400] font-abeezee text-[18px] border border-gray-200 rounded-lg p-4 bg-[#white] mb-5 py-5">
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

                  {/* Reviewed (Editable) */}
                  <div>
                    <div className="font-[400] font-abeezee text-[18px] border border-gray-200 rounded-lg p-4 bg-[#white] mb-5 ">
                      <div className="flex justify-between items-center">
                        Editable AI Generated
                        <div className="bg-[#e6f4ff] p-2  cursor-pointer">
                          <Icon icon="carbon:edit" className="text-[#3693fb]" />
                        </div>
                      </div>
                    </div>
                    <div className="border border-gray-200 rounded-lg bg-white shadow-sm max-h-60 overflow-y-auto p-4">
                      <ReactQuill
                        value={reviewedText}
                        onChange={setReviewedText}
                        modules={modules}
                        theme="snow"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2">
              <div className="w-full bg-white shadow-md border border-gray-300 rounded-lg p-6 md:p-8 mb-5">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h2 className="font-abeezee font-[400] text-[24px] text-[#13294B] mb-4">
                    Related Sections
                  </h2>
                  <div className="grid grid-cols-1">
                    <div className="tags-section mb-5">
                      <div className="flex gap-4 flex-wrap">
                        {/* First link with tooltip */}

                        <div className="relative group inline-block">
                          <span className="bg-[#f1faff] text-[#3e97ff] text-sm font-semibold px-2 py-1 rounded cursor-pointer">
                            <a href="#">
                              <span className="bg-[#f1faff] text-[#3e97ff] text-sm font-semibold px-2 py-1 rounded">
                                14. Rentable Area →
                              </span>
                            </a>
                          </span>

                          <div className="absolute z-10 hidden group-hover:block w-100 bg-black text-white text-xs rounded py-2 px-3 top-[-100px] left-1/2 -translate-x-1/2 shadow-lg">
                            The purpose of this document is to outline the
                            requirements for the Document Management System.
                            This system will help organizations manage their
                            documents efficiently, with features for version
                            control, review, and collaboration.
                            <div className="absolute left-1/2 -bottom-1.5 transform -translate-x-1/2 w-3 h-3 bg-black rotate-45"></div>
                          </div>
                        </div>

                        {/* Second link with tooltip */}
                        <div className="relative group inline-block">
                          <span className="bg-[#f1faff] text-[#3e97ff] text-sm font-semibold px-2 py-1 rounded cursor-pointer">
                            <a href="#">
                              <span className="bg-[#f1faff] text-[#3e97ff] text-sm font-semibold px-2 py-1 rounded">
                                14. Rentable Area →
                              </span>
                            </a>
                          </span>

                          <div className="absolute z-10 hidden group-hover:block w-100 bg-black text-white text-xs rounded py-2 px-3 top-[-120px] left-1/2 -translate-x-1/2 shadow-lg">
                            Additional features include document tracking and
                            audit trails. The purpose of this document is to
                            outline the requirements for the Document Management
                            System. This system will help organizations manage
                            their documents efficiently, with features for
                            version control, review, and collaboration.
                            <div className="absolute left-1/2 -bottom-1.5 transform -translate-x-1/2 w-3 h-3 bg-black rotate-45"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="w-full flex flex-wrap gap-5 justify-end pr-4 md:pr-12 lg:pr-10 xl:pr-10">
              <div className="bg-white rounded-lg shadow-md border border-gray-300 px-6 py-4 mt-8 flex flex-col md:flex-row w-full md:w-auto justify-end space-y-4 md:space-y-0 md:space-x-4">
                {/* <button className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition w-full md:w-auto">
                  Previous
                </button>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg  transition w-full md:w-auto cursor-pointer">
                  Next
                </button>
                <button className="bg-[#5dc58e] text-white px-6 py-2 rounded-lg transition w-full md:w-auto cursor-pointer">
                  Save Changes
                </button>
                <button className="bg-[#ef426b] text-white px-6 py-2 rounded-lg  transition w-full md:w-auto cursor-pointer">
                  Discard Changes
                </button> */}
                <button
                  onClick={handleNewDocumentClick}
                  className="bg-[#7237ee] text-white px-6 py-2 rounded-lg  transition w-full md:w-auto cursor-pointer"
                >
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
