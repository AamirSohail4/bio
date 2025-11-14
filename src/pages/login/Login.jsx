import { useEffect } from "react";
import loginImage from "../../assets/imgs/login.png";
import log0Image from "../../assets/imgs/logo.png";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();
  useEffect(() => {
    document.getElementById("email")?.focus();
  }, []);

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   window.location.href = "/home";
  navigate("/rel/home");
  // };
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/home");
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F9FAFB]">
      {/* Main Container */}
      <div className="flex flex-col lg:flex-row max-w-[1152px] w-full bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Left Box (Image Section) */}
        <div className="relative w-full lg:w-[576px] h-[400px] lg:h-[657px] bg-[#E5E7EB] flex items-center justify-center">
          <img
            src={loginImage}
            alt="Bag"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#13294BB2]" />
          <div className="absolute bottom-5 left-5 px-4 py-1 rounded-md shadow-md text-white z-10">
            <p className="font-zurich text-[24px] lg:text-[30px] font-[700] mb-4 lg:mb-6">
              BioMed Realty
            </p>
            <p className="font-zurich text-[14px] lg:text-[18px] font-[400]">
              Manage your real estate portfolio with confidence
            </p>
          </div>
        </div>

        {/* Right Box (Form) */}
        <div className="w-full lg:w-[576px] h-auto lg:h-[657px] flex flex-col items-center justify-center px-6 lg:px-10 bg-white">
          <div className="mb-5 mt-[27.5px]">
            <img
              src={log0Image}
              alt="Logo"
              className="w-[150px] lg:w-[231px] h-[45px] lg:h-[69px] object-contain"
            />
          </div>

          <h2 className="text-[#13294B] font-[700] text-[24px] text-center font-abeezee mb-5">
            REL Lease Abstract Portal Login
          </h2>
          <p className="text-[#4B5563] font-[400] text-[16px] text-center font-abeezee">
            Access your leases and documents
          </p>

          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[448px] flex flex-col items-center mt-6"
          >
            {/* Email */}
            <div className="w-full mb-6">
              <label className="block text-[#374151] font-abeezee text-[14px] px-2 py-1 rounded-md">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className="w-full h-[40px] lg:h-[50px] mt-[10px] border border-[#E5E7EB] rounded-[8px] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-[#374151] font-abeezee text-[14px] lg:text-[16px]"
              />
            </div>

            {/* Password */}
            <div className="w-full mb-6">
              <label className="block text-[#374151] font-abeezee text-[14px] px-2 py-1 rounded-md">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full h-[40px] lg:h-[50px] mt-[10px] border border-[#E5E7EB] rounded-[8px] px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-[#374151] font-abeezee text-[14px] lg:text-[16px]"
              />
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between mb-6 w-full">
              <label className="flex items-center text-[#4B5563] text-[14px] font-abeezee">
                <input
                  type="checkbox"
                  className="w-4 h-4 mr-2 cursor-pointer"
                />
                Remember me
              </label>
              <a
                href="#"
                className="text-[#00549F] hover:underline text-[14px] font-abeezee"
              >
                Forgot password?
              </a>
            </div>

            {/* Sign In */}
            <button
              type="submit"
              className="w-full bg-[#00549F] text-white py-2 lg:py-3 rounded-lg hover:bg-blue-800 flex items-center justify-center gap-2 font-abeezee text-[16px] cursor-pointer"
            >
              <i className="fa-solid fa-right-to-bracket"></i>
              Sign In
            </button>

            <div className="border-t border-[#E5E7EB] my-6 lg:my-8 w-full"></div>

            {/* Contact Admin */}
            <div className="flex items-center justify-center gap-2 cursor-pointer">
              <i className="fa-solid fa-envelope"></i>
              <span className="text-[#4B5563] font-[400] text-[16px] text-center font-abeezee ">
                Contact Administrator
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
