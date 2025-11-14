import { Icon } from "@iconify/react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export const Home = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewAll, setViewAll] = useState(false); // State to manage view mode
  const itemsPerPage = 5;

  const handleNewDocumentClick = () => {
    navigate("/uploadDocument");
  };

  const handleleaseDocumentClick = () => {
    navigate("/leaseDocument");
  };

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/dummyData.json");
      // const response = await fetch("/biomed/dummyData.json"); for deployment
      const data = await response.json();
      setDocuments(data);
      setFilteredDocuments(data);
    };

    fetchData();
  }, []);

  const handleFilterClick = () => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();

    const filtered = documents.filter(
      (document) =>
        document.title.toLowerCase().includes(lowercasedSearchTerm) ||
        (document.market &&
          document.market.toLowerCase().includes(lowercasedSearchTerm)) ||
        (document.entityName &&
          document.entityName.toLowerCase().includes(lowercasedSearchTerm)) ||
        (document.tenantName &&
          document.tenantName.toLowerCase().includes(lowercasedSearchTerm)) ||
        (document.amendments &&
          document.amendments.toLowerCase().includes(lowercasedSearchTerm)) ||
        (document.executionDate &&
          document.executionDate
            .toLowerCase()
            .includes(lowercasedSearchTerm)) ||
        (document.createdBy &&
          document.createdBy.toLowerCase().includes(lowercasedSearchTerm)) ||
        (document.createdDate &&
          document.createdDate.toLowerCase().includes(lowercasedSearchTerm))
    );

    setFilteredDocuments(filtered);
    setCurrentPage(1);
  };

  const handleDeleteDocument = (id) => {
    if (window.confirm("Are you sure you want to delete this document?")) {
      const updatedDocuments = documents.filter(
        (document, index) => index !== id
      );
      setDocuments(updatedDocuments);
      setFilteredDocuments(updatedDocuments);
      setCurrentPage(1);
    }
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const handleViewAllToggle = () => {
    setViewAll((prev) => !prev);
    setCurrentPage(1); // Reset to first page when toggling view
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  // Use filteredDocuments based on the viewAll status
  const currentItems = viewAll
    ? filteredDocuments // If View All is enabled, show all filtered documents
    : filteredDocuments.slice(indexOfFirstItem, indexOfLastItem); // Otherwise, show paginated items

  const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);

  return (
    <div className="bg-[#F9FAFB] px-4 sm:px-10 lg:px-20 mx-auto">
      <div className="flex items-center justify-between py-5 flex-wrap gap-4">
        <h3 className="text-[#13294B] font-[400] text-[24px] leading-[24px] font-abeezee">
          REL Lease Abstract - Tracking Portal
        </h3>
        <button
          className="bg-[#00549F] font-[400] text-[16px] font-abeezee text-white rounded-lg flex items-center gap-4 px-2 cursor-pointer h-[40px] w-[163.38px] justify-center"
          onClick={handleNewDocumentClick}
        >
          <i className="fa-solid fa-plus"></i>
          New Lease
        </button>
      </div>
      <div className="flex items-center pb-5 flex-wrap gap-4 lg:gap-2">
        <div className="relative flex-grow mr-5">
          <i className="fa-solid fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          <input
            type="search"
            placeholder="Search document ...."
            className="w-full h-[40px] lg:h-[50px] border border-[#E5E7EB] bg-white rounded-[8px] pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-[#374151] font-abeezee font-[400] text-[16px] lg:text-[16px] leading-[24px] lg:leading-[24px]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          className="bg-[#00549F] text-[16px] font-[400] font-abeezee text-white rounded-md flex items-center justify-center gap-2 h-[36px] md:h-[40px] lg:h-[48px] w-[91.56px] hover:bg-[#003f7f] transition cursor-pointer"
          onClick={handleFilterClick}
        >
          <i className="fa-solid fa-filter"></i> Filter
        </button>
      </div>

      <div className="overflow-x-auto lg:overflow-visible rounded-lg shadow-lg">
        <div className="bg-[#F9FAFB] rounded-lg border-[#E5E7EB] pb-3">
          <div className="w-full overflow-x-auto">
            <table className="table-auto w-full min-w-[800px]">
              <thead>
                <tr className="bg-[#00549F] font-abeezee text-[#FFFFFF] text-center font-[200] text-[16px] border-b-2 border-gray-300">
                  <th className="px-4 py-5 min-w-[150px] rounded-tl-lg">
                    Title
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border">Region</th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300">
                    Market
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300">
                    Entity Name
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300">
                    Tenant Name
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300">
                    Amendments
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300">
                    Execution Date
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300">
                    Created By
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300">
                    Created Date
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300">
                    Amendment
                  </th>
                  <th className="px-4 py-5 min-w-[150px] border border-gray-300 rounded-tr-lg">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="text-[14px] text-[#000000] font-[400]">
                {currentItems.map((document, index) => (
                  <tr
                    key={index}
                    className="hover:bg-[#E5E7EB] border-b-8 border-gray-300"
                  >
                    <td className="px-4 py-1 min-w-[150px] bg-white text-[#0075ff] align-top">
                      <Link to="/amendmentsHistory">{document.title}</Link>
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 text-center bg-white align-top">
                      {document.region}
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 text-center bg-white align-top">
                      {document.market}
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 text-center bg-white align-top">
                      {document.entityName}
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 text-center bg-white align-top">
                      {document.tenantName}
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 text-center bg-white align-top">
                      {document.amendments}
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 text-center bg-white align-top">
                      {document.executionDate}
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 text-center bg-white align-top">
                      {document.createdBy}
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 text-center bg-white align-top">
                      {document.createdDate}
                    </td>
                    <td className="px-4 py-3 min-w-[150px] border border-gray-300 bg-white text-center align-middle">
                      <button
                        className="cursor-pointer flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all duration-300 ease-in-out mx-auto"
                        onClick={handleleaseDocumentClick}
                      >
                        <i className="fa-solid fa-plus text-2xl cursor-pointer"></i>
                      </button>
                    </td>
                    <td className="flex justify-between items-center bg-white px-2 py-[30px] min-w-[150px]">
                      <Icon
                        icon="fa6-regular:file-pdf"
                        className="text-[#DC2626] w-[27px] h-[28px] text-[27px] font-bold font-abeezee cursor-pointer"
                      />
                      <Icon
                        icon="tabler:file-word"
                        className="text-[#2563EB] w-[27px] h-[28px] text-[27px] font-bold font-abeezee cursor-pointer"
                      />
                      <Icon
                        icon="fluent-emoji-flat:cross-mark"
                        className="text-2xl font-abeezee cursor-pointer"
                        onClick={() => handleDeleteDocument(index)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center w-full mt-4">
        <div className="flex justify-center items-center flex-grow">
          <button
            className={`px-4 py-2 text-[#4B5563] bg-[#E5E7EB] rounded-md hover:bg-[#00549F] hover:text-[#FFFFFF] mx-2 cursor-pointer ${
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <div className="flex space-x-2">
            {!viewAll &&
              totalPages > 0 &&
              [...Array(totalPages).keys()].map((page) => (
                <button
                  key={page}
                  className={`px-4 py-2 rounded-md cursor-pointer ${
                    currentPage === page + 1
                      ? "bg-[#00549F] text-white"
                      : "bg-[#E5E7EB] text-[#4B5563] hover:bg-[#00549F] hover:text-[#FFFFFF]"
                  }`}
                  onClick={() => {
                    if (!viewAll) {
                      goToPage(page + 1);
                    }
                  }}
                >
                  {page + 1}
                </button>
              ))}
          </div>

          <button
            className={`bg-[#E5E7EB] px-4 py-2 text-[#4B5563] rounded-md hover:bg-[#00549F] hover:text-[#FFFFFF] mx-2 cursor-pointer ${
              currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>

        <div className="hidden lg:block">
          <button
            className="bg-[#E5E7EB] px-4 py-2 text-[#4B5563] rounded-md hover:bg-[#00549F] hover:text-[#FFFFFF] cursor-pointer"
            onClick={handleViewAllToggle} // Call the function on click
          >
            {viewAll ? "View Paginated" : "View All"}
          </button>
        </div>
      </div>
    </div>
  );
};
