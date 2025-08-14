import React from 'react';
import Button from './Common/Button';

const Section1 = () => {
  return (
    <div className="relative w-full overflow-hidden bg-black">

      <img src="/Frame1.png" alt="Globe" className="absolute inset-0 w-full h-[] object-cover" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-8 sm:mb-12 w-[90vw] sm:w-[80vw] md:w-[60vw] lg:w-[40vw] mt-[5vh] sm:mt-[10vh] mx-auto">
          <h1 className="text-[6vw] sm:text-[4vw] md:text-[3vw] lg:text-[2vw] xl:text-[3vw] font-bold text-white leading-tight mb-2">
            Your life's work,<br /> powered by our life's work
          </h1>
        </div>

        <div className="bg-black bg-opacity-80 rounded-3xl p-8 sm:p-12 lg:p-16 max-w-5xl w-full mx-auto backdrop-blur-sm">

          <div className="flex justify-center mb-8">
            <img src="/Logo.png" alt="Logo" className="h-[4vh] w-[10vw] sm:h-20 sm:w-30" />
          </div>

          <div className="text-center mb-8 sm:mb-12">
            <p className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed mb-4 max-w-3xl mx-auto">
              A unique and powerful software suite to transform the way you work.
              Designed for businesses of all sizes, built by a company that values your privacy.
            </p>
          </div>

          {/* <div className="flex justify-center mb-12 sm:mb-16">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg sm:text-xl transition-colors duration-300 shadow-lg hover:shadow-xl">
              Get Started For Free
            </button>
          </div> */}

          <div className="w-full">
            <h3 className="text-lg sm:text-xl lg:text-2xl text-gray-300 text-center mb-8 sm:mb-12 font-medium">
              Featured Apps
            </h3>

            <div className="flex flex-wrap justify-center gap-8 sm:gap-12 lg:gap-16 mb-8 sm:mb-12">

              <div className="flex flex-col items-center text-center group cursor-pointer bg-[#1F2022] gap-[4px] p-[2rem] w-[8rem]  rounded-[20px]">
                <img src="/HRM.png" alt="Logo" />
                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">HRM</span>
              </div>

              <div className="flex flex-col items-center text-center group cursor-pointer bg-[#1F2022] gap-[4px] p-[2rem] w-[8rem]  rounded-[20px]">
                <img src="/Payroll.png" alt="Logo" />

                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">Payroll</span>
              </div>

              <div className="flex flex-col items-center text-center group cursor-pointer bg-[#1F2022] gap-[4px] p-[2rem] w-[8rem]  rounded-[20px]">
                <img src="/Accounts.png" alt="Logo" />

                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">Accounts</span>
              </div>

              <div className="flex flex-col items-center text-center group cursor-pointer bg-[#1F2022] gap-[4px] p-[2rem] w-[8rem]  rounded-[20px]">
                <img src="/BGV.png" alt="Logo" />
                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">BGV</span>
              </div>

              <div className="flex flex-col items-center text-center group cursor-pointer bg-[#1F2022] gap-[4px] p-[2rem] w-[8rem]  rounded-[20px]">
                <img src="/Mail.png" alt="Logo" />

                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">Mail</span>
              </div>
            </div>

            <div className="text-center">
              <Button 
                label="Explore all products" 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section1;