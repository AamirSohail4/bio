import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const LeaseDocument = () => {
  const [progress, setProgress] = useState(0);
  const [uploadComplete, setUploadComplete] = useState(false);
  const [fileName, setFileName] = useState("");
  const [isUploadClicked, setIsUploadClicked] = useState(false);

  const navigate = useNavigate();

  const handleNewDocumentClick = () => {
    navigate("/home");
  };

  const handleReviwDocumentClick = () => {
    navigate("/amendmentReview");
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
    e.preventDefault();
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
          {/* Left: Title */}
          <h3 className="text-[#13294B] text-[24px] md:text-[24px] font-[400] font-abeezee leading-[24px] font-zurich pt-4 pb-12">
            REL Lease Abstract - Upload Amendment Document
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
              <p className="text-[#4B5563] text-[16px] font-[400] mt-2 mb-2 text-sm">
                Drag and Drop Your Lease Here or
              </p>

              {/* Browse Files Button */}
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
          {/* Upload & Cancel Buttons */}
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
          <div className="w-full mb-5">
            {/* Title */}
            {uploadComplete && (
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[#F0FFF4] border border-green-200 text-green-800 px-5 py-4 rounded-lg shadow-sm w-full mb-4 mt-6">
                <div className="flex flex-col">
                  <p className="flex items-center mb-2">
                    <i className="fa-solid fa-circle-check text-green-600 mr-2"></i>
                    Amendment Processed successfully!
                  </p>
                  <p className="text-sm">
                    Current Amendments: <span className="font-medium">5</span>
                  </p>
                  <p className="text-sm">
                    Last Amendment Uploaded:
                    <span className="font-medium">April 7, 2025</span>
                  </p>
                </div>

                <button
                  className="mt-4 md:mt-0 bg-[#DC2626] text-white h-[40px] w-[198px] rounded-md shadow font-abeezee text-[14px] font-[400] cursor-pointer"
                  onClick={handleReviwDocumentClick}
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
                  // onClick={handlereviewClick}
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
        <div className="bg-white p-6 rounded-lg shadow mt-6">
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
