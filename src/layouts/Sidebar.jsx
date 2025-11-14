import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");

  // Menu items data (same as your original)
  // Menu items data
  const menuItems = [
    {
      id: "property-address",
      title: "1. Property Address",
      path: "",
    },
    { id: "premises", title: "2. Premises", path: "" },
    {
      id: "execution-date",
      title: "3. Execution Date",
      path: "",
    },
    // { id: "landlord", title: "4. Landlord", path: "/landlordAddress" },
    // {
    //   id: "landlord-notice",
    //   title: "5. Landlord Notice Address",
    //   path: "/landlordAddress",
    // },
    // { id: "tenant", title: "6. Tenant", path: "/tenant" },
    // {
    //   id: "tenant-notice",
    //   title: "7. Tenant Notice Address",
    //   path: "/tenantNoticeAddress",
    // },
    // {
    //   id: "security-deposit-form",
    //   title: "8. Security Deposit Form",
    //   path: "/securityDepositForm",
    // },
    // {
    //   id: "security-deposit-amount",
    //   title: "9. Security Deposit Amount",
    //   path: "/securityDepositAmount",
    // },
    // { id: "term", title: "10. Term", path: "/term" },
    // {
    //   id: "rent-commencement",
    //   title: "11. Rent Commencement Date",
    //   path: "/rentCommencementDate",
    // },
    // { id: "base-rent", title: "12. Base Rent", path: "/baseRent" },
    // {
    //   id: "base-rent-increases",
    //   title: "13. Base Rent Increases",
    //   path: "/baseRentIncreases",
    // },
    // {
    //   id: "property-address-2",
    //   title: "14. Property Address",
    //   path: "/propertyAddress2",
    // },
    // { id: "premises-2", title: "15. Premises", path: "/premises2" },
    // {
    //   id: "execution-date-2",
    //   title: "16. Execution Date",
    //   path: "/executionDate2",
    // },
    // { id: "permitted-use", title: "17. Permitted Use", path: "/permittedUse" },
    // { id: "initial-ti", title: "18. Initial TI Allowa", path: "/initialTI" },
    // {
    //   id: "initial-ti-allowance",
    //   title: "19. Initial TI Allowance",
    //   path: "/initialTIAllowance",
    // },
    // { id: "renewal-rent", title: "20. Renewal Rent", path: "/renewalRent" },
    // { id: "renewal-rent-2", title: "21. Renewal Rent", path: "/renewalRent2" },
    // { id: "rofo", title: "21. ROFO", path: "/rofo" },
    // {
    //   id: "capital-expenditures",
    //   title: "22. Capital Expenditures",
    //   path: "/capitalExpenditures",
    // },
  ];

  // Filter menu items based on search term
  const filteredItems = menuItems.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside className="lg:col-span-2 bg-white shadow-md rounded-md h-screen flex flex-col">
      {/* Fixed Search Input */}
      <div className="p-4 sticky top-0 bg-white z-10 border-b border-gray-200">
        <div className="relative">
          <input
            type="text"
            placeholder="Search Sections..."
            className="w-full px-4 py-2 border border-[#E5E7EB] rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto">
        <ul className="space-y-2 p-4">
          {/* Header item */}
          <li className="bg-[#00549F] text-white font-abeezee font-[400] text-[16px] px-4 py-2 rounded-md border border-[#E5E7EB]">
            <Link to="" className="block">
              Header
            </Link>
          </li>

          {/* Menu items */}
          {filteredItems.map((item) => (
            <li
              key={item.id}
              className={`${
                location.pathname === item.path
                  ? "bg-[#00549F] text-white"
                  : "bg-white text-[#374151]"
              } font-abeezee font-[400] text-[16px] px-4 py-2 rounded-md border-b border-[#E5E7EB]`}
            >
              <Link
                to={item.path}
                className="block hover:border-b hover:border-[#E5E7EB]"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
