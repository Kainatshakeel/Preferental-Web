import React from 'react';

const Dashboard = () => {
  return (
    <div className='mt-16 lg:ml-6 bg-[#FFFFFF] pt-4 pl-4 pb-6 rounded-xl xs:ml-0'>
      <h1 className='text-[#2D3748] text-lg font-bold pb-2'>Generated Screenings Links</h1>
      <p className='text-[#A0AEC0] w-11/12 text-sm leading-5'>
        This section allows landlords and agents to generate and send a screening link to potential tenants. The link enables tenants to start the screening process easily and securely.
      </p>
      <p className='text-[#A0AEC0] w-11/12 text-sm leading-6 mt-4'>
        Enter the details of the potential tenant to generate a screening link.
      </p> 

      <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-4 p-1 mt-4">
        {/* Row 1 */}
        <div>
          <label htmlFor="fname" className="block text-xs font-bold text-[#515B6D]">First Name</label>
          <input
            type="text"
            id="fname"
            placeholder='John'
            className="mt-1 p-3 block w-full focus:outline-none focus:ring-0 border border-[#E2E8F0] rounded-xl  sm:text-sm placeholder-black"
          />
        </div>
        <div>
          <label htmlFor="lname" className="block text-xs font-bold text-[#515B6D]">Last Name</label>
          <input
            type="text"
            id="lname"
            placeholder='Smith'
            className="mt-1 p-3 block w-full focus:outline-none focus:ring-0 border border-[#E2E8F0] rounded-xl  sm:text-sm placeholder-black"
          />
        </div>

        <div>
          <label htmlFor="mobile" className="block text-xs font-bold text-[#515B6D]">Mobile Number</label>
          <input
            type="tel"
            id="mobile"
            placeholder='+27 (0) 82 123 1234'
            className="mt-1 p-3 block w-full focus:outline-none focus:ring-0 border border-[#E2E8F0] rounded-xl  sm:text-sm placeholder-black"
            pattern="[0-9]{10}" // Example pattern for 10-digit numbers
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-bold text-[#515B6D]">Email Address</label>
          <input
            type="text"
            id="email"
            placeholder='john.smith@kpmg.com'
            className="mt-1 p-3 block w-full focus:outline-none focus:ring-0 border border-[#E2E8F0] rounded-xl  sm:text-sm placeholder-black"
          />
        </div>

        {/* Row 2 */}
        <div>
          <label htmlFor="property" className="block text-xs font-bold text-[#515B6D]">Property Address</label>
          <input
            type="text"
            id="property"
            placeholder='123 Grayston Drive, Sandton, Johannesburg'

            className="mt-1 p-3 block w-full focus:outline-none focus:ring-0 border border-[#E2E8F0] rounded-xl  sm:text-sm placeholder-black"
          />
        </div>

        <div>
          <label htmlFor="occupationdate" className="block text-xs font-bold text-[#515B6D]">Occupation Date</label>
          <input
            type="text"
            id="occupationdate"
placeholder='01 August 2024'
            className="mt-1 p-3 block w-full focus:outline-none focus:ring-0 border border-[#E2E8F0] rounded-xl  sm:text-sm placeholder-black"
          />
        </div>

       <div>
  <label htmlFor="rent" className="block text-xs font-bold text-[#515B6D]">Monthly Rental Amount</label>
  <div className="flex items-center mt-1 p-3 border border-[#E2E8F0] rounded-xl">
    <span className="text-[#D9D9D9] font-medium">R</span>
    <input
      type="text"
      id="rent"
      placeholder='12 500.00'
      className="ml-2 w-full border-none focus:outline-none focus:ring-0 sm:text-sm placeholder-black"
    />
  </div>
</div>


        <div>
          <label htmlFor="lease" className="block text-xs font-bold text-[#515B6D]">Lease Term</label>
          <input
            type="text"
            id="lease"
            placeholder='12 Months'
            className="mt-1 p-3 block w-full focus:outline-none focus:ring-0 border border-[#E2E8F0] rounded-xl  sm:text-sm placeholder-black"
          />
        </div>
      </form>
      <div className="space-x-2 mt-4 p-1 flex flex-row gap:4 ">
  {/* First Button */}
  <button
    className="px-4 py-2 sm:px-12 sm:py-2 rounded-md text-white bg-[#0D63C9]"
  >
    Generate Email Link
  </button>

  {/* Second Button */}
  <button
    className="px-4 py-2 sm:px-12  sm:py-2 rounded-md text-white bg-[#4BC3F9]"
  >
    Generate SMS Link
  </button>
</div>


    </div>
  );
}

export default Dashboard;

