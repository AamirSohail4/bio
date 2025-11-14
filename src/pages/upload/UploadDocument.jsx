import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const UploadDocument = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [isUploadClicked, setIsUploadClicked] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleNewDocumentClick = () => {
    navigate("/home");
  };

  const handlereviewClick = () => {
    navigate("/review");
  };

  const handleFileUploads = () => {
    if (!fileName) {
      alert("Please select a file before uploading.");
      return;
    }

    setIsUploadClicked(true);
    setProgress(0);
    setUploadComplete(false);

    let percent = 0;
    const interval = setInterval(() => {
      percent += 10;
      setProgress(percent);
      if (percent >= 100) {
        clearInterval(interval);
        setUploadComplete(true);
        setFileName("");
      }
    }, 300);
  };

  const handleFileUpload = (file) => {
    if (file) {
      setFileName(file.name);
      setProgress(0);
      setUploadComplete(false);
    }
  };

  const handleInputFile = (e) => {
    const file = e.target.files[0];
    handleFileUpload(file);
  };

  const handleBrowseClick = () => {
    document.getElementById("file-input").click();
  };

  // Drag and Drop Handlers
  const handleDragOver = (e) => {
    e.preventDefault(); // Prevent default behavior (Prevent file from being opened)
    e.stopPropagation();
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const file = e.dataTransfer.files[0];
    handleFileUpload(file);
  };

  return (
    <>
      <div className="bg-[#F9FAFB] w-full px-6 md:px-24 lg:px-84 xl:px-84 flex justify-center">
        <div className="w-full py-5 flex-wrap gap-4">
          <h3 className="text-[#13294B] font-abeezee font-[400] text-[24px] md:text-[24px] leading-[24px] pt-4 pb-12">
            REL Lease Abstract - Upload Document
          </h3>

          {/* Drag and Drop Section */}
          <div
            id="drop-zone"
            className="w-full bg-[#F9FAFB] border-2 border-gray-300 border-dashed rounded-lg mb-5 cursor-pointer"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="mt-6 p-6 text-center">
              <div className="flex justify-center">
                {/* Upload icon */}
                <i className="fa-solid fa-cloud-arrow-up text-3xl text-[#9CA3AF]"></i>
              </div>
              <p className="text-[#4B5563] font-abeezee font-[400] text-[16px] mt-2 mb-2 text-sm">
                Drag and Drop Your Lease Here or
              </p>

              <button
                id="browse-btn"
                onClick={handleBrowseClick}
                className="cursor-pointer mt-3 bg-[#00549F] mb-3 text-white w-[124px] h-[40px] rounded-lg shadow-md hover:bg-[#003F7F] text-[16px] font-[400] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Browse files
              </button>

              <input
                type="file"
                id="file-input"
                onChange={handleInputFile}
                className="hidden"
                accept=".pdf,.doc,.docx,.txt"
              />
              {fileName && (
                <p className="text-gray-600 mt-2 text-sm">
                  Selected File: {fileName}
                </p>
              )}
            </div>
          </div>
          {/* Form Section */}
          <div className="w-full bg-white shadow-md rounded-lg p-6 ">
            {/* Title */}
            <h4 className="font-abeezee font-[400] text-[18px] text-[#13294B] mb-4">
              Property Details
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-[#374151] font-[600]">
              {/* Entity ID - Legal Name */}
              <div>
                <label className="block font-abeezee font-[400] text-[14px]">
                  Entity Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Entity Name"
                  className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#374151] bg-white font-abeezee font-[400] text-[14px] leading-[24px]"
                />
              </div>
              {/* Tenant Name */}
              <div>
                <label className="block font-abeezee font-[400] text-[14px]">
                  Tenant Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Tenant Name"
                  className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#374151] bg-white font-abeezee font-[400] text-[14px] leading-[24px]"
                />
              </div>
              {/* Building Address */}
              <div>
                <label className="block font-abeezee font-[400] text-[14px]">
                  Region
                </label>
                <input
                  type="text"
                  placeholder="Enter Region"
                  className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#374151] bg-white font-abeezee font-[400] text-[14px] leading-[24px]"
                />
              </div>
              {/* Market */}
              <div>
                <label className="block font-abeezee font-[400] text-[14px]">
                  Market
                </label>
                <input
                  type="text"
                  placeholder="Enter Market"
                  className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#374151] bg-white font-abeezee font-[400] text-[14px] leading-[24px]"
                />
              </div>
              {/* Execution Date */}
              <div>
                <label className="block font-abeezee font-[400] text-[14px]">
                  Execution Date
                </label>
                <input
                  type="date"
                  className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#374151] bg-white font-abeezee font-[400] text-[14px] leading-[24px]"
                />
              </div>
            </div>
          </div>
          {/* Upload & Cancel Buttons */}
          <div className="w-full ">
            {/* Upload Button */}
            <div className="flex mt-4 space-x-3">
              {!isUploadClicked && (
                <div className="flex mt-4 space-x-3">
                  <button
                    onClick={handleFileUploads}
                    className="cursor-pointer bg-[#00549F] hover:bg-[00549F] text-white py-1 px-6 rounded"
                  >
                    Upload
                  </button>
                  <button
                    onClick={handleNewDocumentClick}
                    className="cursor-pointer border border-[#D1D5DB] text-[#000000] bg-[#D1D5DB] hover:bg-[#D1D5DB] py-1 px-6 rounded"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* Success Card */}
            {progress == 100 && uploadComplete && (
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[#F0FFF4] border border-green-200 text-green-800 px-5 py-4 rounded-lg shadow-sm w-full mb-4 mt-6">
                <div className="flex flex-col">
                  <p className="flex items-center mb-2">
                    <i className="fa-solid fa-circle-check text-green-600 mr-2"></i>
                    Lease Processed Successfully!
                  </p>
                  <p className="text-sm">
                    The Original Lease has been Uploaded
                  </p>
                </div>

                <button
                  onClick={handlereviewClick}
                  className="mt-4 md:mt-0 bg-[#DC2626] text-white h-[40px] w-[198px] rounded-md shadow font-abeezee text-[14px] font-[400] cursor-pointer"
                >
                  Review
                </button>
              </div>
            )}
            {/* Dublicate Erro Card */}
            {progress == 100 && !uploadComplete && (
              <div className=" md:flex-row justify-between items-start md:items-center bg-[#fdf1f1] border border-red-200 text-green-800 px-5 py-4 rounded-lg shadow-sm w-full mb-4 mt-6">
                <div className="flex flex-col">
                  <p className="flex items-center mb-2 font-abeezee text-[14px] font-[400] text-[#b81b1b]">
                    <i className="fa-solid fa-circle-xmark text-[18px] text-red-600 mr-2"></i>
                    Duplicate Lease
                  </p>
                  <p className="font-abeezee text-[14px] font-[400]  text-[#df3f3f] mb-3">
                    This lease already exists
                  </p>
                </div>

                <button
                  onClick={handlereviewClick}
                  className="mt-4 md:mt-0 bg-[#DC2626] text-white h-[40px] w-[198px] rounded-md shadow font-abeezee text-[14px] font-[400] cursor-pointer"
                >
                  View Lease
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Progress and Success Card */}
      {progress > 0 && progress < 100 && (
        <div className="bg-white p-6 rounded-lg shadow ">
          <h2 className="font-abeezee font-[400] text-[18px] mb-4">
            Generation Status
          </h2>

          <div className="bg-[#EFF6FF] text-[#00549F] font-abeezee font-[400] text-[16px] inline-block px-6 py-3 rounded-full text-center mb-2">
            {progress < 100
              ? `Processing ${progress}% Complete`
              : "Upload Complete"}
          </div>

          <div className="w-full bg-[#E5E7EB] h-4 rounded-lg">
            <div
              className="bg-[#00549F] h-4 rounded-lg transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}
    </>
  );
};
