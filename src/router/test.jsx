import React from "react";

const LeaseAbstractUpload = () => {
  return (
    <div className="bg-[#F9FAFB] w-full px-6 md:px-24 lg:px-84 xl:px-84 flex justify-center">
      <div className="w-full py-5 flex-wrap gap-4">
        {/* Left: Title */}
        <h3 className="text-[#13294B] font-abeezee font-[400] text-[24px] md:text-[24px] leading-[24px] pt-4 pb-12">
          REL Lease Abstract - Upload Document
        </h3>
        <div className="w-full bg-white shadow-md border border-gray-300 rounded-lg p-6 mb-5 hidden">
          {/* Document Type */}
          <div>
            <label className="font-abeezee font-[400] text-[18px] text-[#13294B]">
              Document Type
            </label>
            <div className="flex items-center gap-4 mt-4">
              {/* Lease */}
              <label className="flex items-center gap-4 cursor-pointer">
                <input
                  type="radio"
                  name="documentType"
                  className="form-radio text-[#0075FF] focus:ring-blue-500 scale-150"
                  checked
                />
                <span className="font-[550] text-[18px] text-[#000000]">
                  Lease
                </span>
              </label>
              {/* Amendment */}
              <label className="flex items-center gap-4 cursor-pointer">
                <input
                  type="radio"
                  name="documentType"
                  className="form-radio text-blue-600 focus:ring-blue-500 scale-150"
                />
                <span className="font-abeezee font-[400] text-[18px] text-[#000000]">
                  Amendment
                </span>
              </label>
            </div>
          </div>
        </div>
        {/* Drag and Drop Section */}
        <div
          id="drop-zone"
          className="w-full bg-[#F9FAFB] border-2 border-gray-300 border-dashed rounded-lg mb-5 cursor-pointer"
        >
          <div className="mt-6 p-6 text-center">
            <div className="flex justify-center">
              {/* Upload icon */}
              <i className="fa-solid fa-cloud-arrow-up text-3xl text-[#9CA3AF]"></i>
            </div>
            <p className="text-[#4B5563] font-abeezee font-[400] text-[16px]mt-2 mb-2 text-sm">
              Drag and Drop Your Lease Here or
            </p>

            {/* Browse Files Button */}
            <button
              id="browse-btn"
              className="cursor-pointer mt-3 bg-[#00549F] mb-3 text-white px-6 py-2.5 rounded-lg shadow-md hover:bg-[#003F7F] font-abeezee font-[400] text-[16px]focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              Browse files
            </button>

            {/* Hidden file input */}
            <input
              type="file"
              id="file-input"
              className="hidden"
              accept=".pdf,.doc,.docx,.txt"
            />
            <p id="file-name" className="text-gray-600 mt-2 text-sm"></p>
          </div>
        </div>

        {/*Form Section*/}
        <div className="w-full bg-white shadow-md rounded-lg p-6 mb-5">
          {/* Title */}
          <h4 className="font-abeezee font-[400] text-[18px] text-[#13294B] mb-4">
            Property Details
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-[#374151] font-[600]">
            {/* Entity ID - Legal Name */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Entity ID - Legal Name*
              </label>
              <select className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] cursor-pointer leading-[24px]">
                <option>Select Legal Name</option>
              </select>
            </div>

            {/* Building ID */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Building ID
              </label>
              <input
                type="text"
                placeholder="Enter Building ID"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Entity Name */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Entity Name
              </label>
              <input
                type="text"
                placeholder="Enter Entity Name"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Building Address */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Building Address
              </label>
              <input
                type="text"
                placeholder="Enter Building Address"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Region */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Region
              </label>
              <input
                type="text"
                placeholder="Enter Region"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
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
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Assistant Property Manager */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Assistant Property Manager
              </label>
              <input
                type="text"
                placeholder="Enter Assistant Property Manager"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Property Manager */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Property Manager
              </label>
              <input
                type="text"
                placeholder="Enter Property Manager"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Construction Accountant */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Construction Accountant
              </label>
              <input
                type="text"
                placeholder="Enter Construction Accountant"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px]leading-[24px]"
              />
            </div>

            {/* Operation Accountant */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Operation Accountant
              </label>
              <input
                type="text"
                placeholder="Enter Operation Accountant"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Operation Reviewer */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Operation Reviewer
              </label>
              <input
                type="text"
                placeholder="Enter Operation Reviewer"
                className="w-full mt-1 px-4 py-2 border rounded-md border-[#E5E7EB] text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Construction Reviewer */}
            <div>
              <label className="block font-abeezee font-[400] text-[14px]">
                Construction Reviewer
              </label>
              <input
                type="text"
                placeholder="Enter Construction Reviewer"
                className="w-full mt-1 px-4 py-2 border border-[#E5E7EB] rounded-md text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>

            {/* Legal Contact */}
            <div className="md:col-span-2">
              <label className="block font-abeezee font-[400] text-[14px]">
                Legal Contact*
              </label>
              <input
                type="text"
                placeholder="Enter Legal Contact"
                className="w-full mt-1 px-4 py-2 border border-[#E5E7EB] rounded-md text-[#ADAEBC] bg-white font-abeezee font-[400] text-[16px] leading-[24px]"
              />
            </div>
          </div>
        </div>
        {/*message1*/}
        <div className="w-full bg-[#F0FDF4] shadow-md rounded-lg p-6 mb-5 hidden">
          {/* Header */}
          <div className="flex items-center space-x-2 text-[#15803D]">
            <span className="text-lg">
              <i className="fa-solid fa-circle-check"></i>
            </span>
            <span className="text-[16px] font-[700]">
              Original Lease Uploaded
            </span>
          </div>

          {/* Description */}
          <p className="mt-2 text-sm text-[#16A34A]">
            The Original Lease has been Uploaded.
          </p>
        </div>
        {/*message 2*/}
        <div className="w-full bg-[#FEF2F2] shadow-md border-[#FECACA] rounded-lg p-6 mb-5 hidden">
          {/* Header */}
          <div className="flex items-center space-x-2">
            <span className="text-[#B91C1C] text-lg">
              <i className="fa-regular fa-circle-xmark"></i>
            </span>
            <span className="text-[#B91C1C] text-[16px] font-[700]">
              Duplicate Lease
            </span>
          </div>

          {/* Description */}
          <p className="mt-2 text-sm text-[#DC2626]">
            This lease already exists.
          </p>

          {/* View Lease Button */}
          <button className="mt-3 bg-[#DC2626] hover:bg-red-700 text-white py-2 px-10 rounded">
            View Lease
          </button>
        </div>

        {/* Upload & Cancel Buttons */}
        <div className="flex mt-4 space-x-3">
          <button className="cursor-pointer bg-[#00549F] hover:bg-[00549F] text-white py-1 px-6 font-abeezee font-[400] text-[16px] rounded">
            Upload
          </button>
          <button
            onClick={() => (window.location.href = "../../index.html")}
            className="cursor-pointer border border-[#D1D5DB] text-[#000000] bg-[#D1D5DB] hover:bg-[#D1D5DB] py-1 font-abeezee font-[400] text-[16px] px-6 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaseAbstractUpload;
