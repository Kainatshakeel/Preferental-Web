import React from 'react'
import CustomCard from '../../Components/cardComponent/Card'
import { FaCheckCircle } from 'react-icons/fa'
import { FaCircle } from 'react-icons/fa'

const ScreeningSummary = () => {
  // Data for cards in each column
  const firstColumnData = [
    {
      title: "Main Applicant",
      name: "John Smith",
      details: [
        { label: "Identification Number", value: "8502021234087" },
        { label: "Deceased Date", value: "N/A" },
        { label: "First Name", value: "John" },
        { label: "Last Name", value: "Smith" },
        { label: "Gender", value: "Male" },
       
       
        
        { label: "Marital Status", value: "Single" },
        { label: "Address", value: "123 Main Street" },
      ],
      borderColor: null,
      checkIcon: false
    },
    {
      title: "Identification Verification",
      status: "Verified",
      comments: "The South African ID number 8502021234087 is valid and matches the records from the Department of Home Affairs.",
      borderColor: "#03EC44",
      checkIcon: true,
    },
    {
      title: "Credit Report",
      status: "Good",
      creditScore: "674",
      adverseInfo: "None",
      comments: "No adverse information found on the credit report. Credit history is positive.",
      borderColor: "#03EC44",
      checkIcon: true,
    },
    {
      title: "Occupants and Pets",
      status: "Complete",
      additionalOccupants: "1",
      pets: "None",
      comments: "One additional occupant or pet indicated.",
      borderColor: "#03EC44",
      checkIcon: true,
    }
  ];

  const secondColumnData = [
    {
      title: "Screening Summary",
      applicant: "John Smith",
      idNumber: "850202 1234 08",
      creditScore: "674",
    },
  
    {
      title: "Employment Verification",
      status: "Verified",
      employer: "KPMG Global",
      position: "Accountant",
      employeeNumber: "12345",
      income: "R25,000.00",
      yearsOfEmployment: "5 years",
      comments: "Employment details confirmed with HR contact.",
      borderColor: "#03EC44",
      checkIcon: true,
    },
    {
      title: "Affordability Check",
      status: "Complete",
      comments: "Affordability assessment passed.",
      borderColor: "#03EC44",
    }
  ];

  const thirdColumnForm = {
    title: "Additional Information",
    formFields: ["Field 1", "Field 2", "Field 3"],
  };

  return (
    <>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10'>
        {/* First Column */}
        <>
      <div className='flex flex-col gap-4'>
        {/* Loop through the cardData array */}
        {firstColumnData.map((card, index) => (
          <div key={index}>
            <CustomCard borderColor={card.borderColor}>
              <div className='flex justify-between'>
                <div className="text-left font-bold text-lg text-[#2D3748] pb-4">
                  {card.title}
                </div>
                {card.checkIcon && <FaCheckCircle className='text-[#03EC44] text-2xl' />}
              </div>
              {/* First card special rendering for "Main Applicant" */}
              {index === 0 ? (
                <>
                  <div className='bg-[#F6F6F6] p-3 rounded-lg text-[#8F9098]'>
                    {card.name}
                  </div>
                  <div className="grid grid-cols-2 gap-12 pl-2 mt-4 rounded-lg">
                    {/* Loop through the details array to display the labels and values */}
                    <div>
                      {card.details.slice(0, 4).map((detail, i) => (
                        <div key={i} className="mt-2">
                          <div className="text-[#515B6D] font-bold">{detail.label}</div>
                          <div className="text-[#59606E]">{detail.value}</div>
                        </div>
                      ))}
                    </div>
                    <div>
                      {card.details.slice(4).map((detail, i) => (
                        <div key={i} className="mt-2">
                          <div className="text-[#515B6D] font-bold">{detail.label}</div>
                          <div className="text-[#59606E]">{detail.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* Other cards rendering */
                <div className='py-4'>
                  <p className='text-[#59606E] text-base font-bold'>
                    Status:<span className='text-[#59606E] text-base font-normal'> {card.status}</span>
                  </p>
                  {card.creditScore && <p className='text-[#59606E] text-base font-normal'>Credit Score: {card.creditScore}</p>}
                  {card.adverseInfo && (
                    <p className='text-[#59606E] text-base font-bold'>
                      Adverse Information:<span className='text-[#59606E] text-base font-normal'> {card.adverseInfo}</span>
                    </p>
                  )}
                  {/* Additional Occupants and Pets for specific cards */}
                  {card.additionalOccupants && (
                    <p className='text-[#59606E] text-base font-bold'>
                      Additional Occupants:<span className='text-[#59606E] text-base font-normal'> {card.additionalOccupants}</span>
                    </p>
                  )}
                  {card.pets && (
                    <p className='text-[#59606E] text-base font-bold'>
                      Pets:<span className='text-[#59606E] text-base font-normal'> {card.pets}</span>
                    </p>
                  )}
                  <p className='text-[#59606E] text-base font-bold'>
                    Comments:<span className='text-[#59606E] text-base font-normal'> {card.comments}</span>
                  </p>
                </div>
              )}
            </CustomCard>
          </div>
        ))}
      </div>
    </>

        {/* Second Column */}
        <div  className='flex flex-col gap-6'>
          {secondColumnData.map((card, index) => (
            <CustomCard key={index} borderColor={card.borderColor}>
              <div className='text-left font-bold text-lg text-[#2D3748] pb-4'>
                {card.title}
              </div>
              {/* Special content for Screening Summary */}
              {index === 0 && (
                <>
                  <p className='text-[#59606E] text-base font-bold'>Applicant: <span className='text-[#59606E] text-base font-normal'> {card.applicant}</span></p>
                  <p className='text-[#59606E] text-base font-bold'>Identification Number:<span className='text-[#59606E] text-base font-normal'> {card.idNumber} </span> </p>
                  <p className='text-[#59606E] text-base font-bold'>Credit Score:<span className='text-[#59606E] text-base font-normal'> {card.creditScore} </span> </p>
                </>
              )}
              {/* Special content for Suitability as a Tenant */}
              {index === 1 && (
                <>
                  <div className='flex items-center'>
                    <p className='text-[#59606E] text-base font-bold'>Status: {card.status}</p>
                    {card.icon}
                  </div>
                  <p className='text-[#59606E] text-base font-bold'>Comments: {card.comments}</p>
                </>
              )}
              {/* Employment Verification and Affordability Check */}
              {index > 1 && (
                <div className='py-4'>
                  <p className='text-[#59606E] text-base font-bold'>
                    Status:<span className='text-[#59606E] font-normal'> {card.status}</span>
                  </p>

                  {card.employer && (
                    <p className='text-[#59606E] text-base font-bold'>Employer:<span className='text-[#59606E] font-normal'> {card.employer}</span></p>
                  )}
                  {card.position && (
                    <p className='text-[#59606E] text-base font-bold'>Position:<span className='text-[#59606E] font-normal'> {card.position}</span></p>
                  )}
                  {card.employeeNumber && (
                    <p className='text-[#59606E] text-base font-bold'>Employee Number:<span className='text-[#59606E] font-normal'> {card.employeeNumber}</span></p>
                  )}
                  {card.income && (
                    <p className='text-[#59606E] text-base font-bold'>Net Monthly Income:<span className='text-[#59606E] font-normal'> {card.income}</span></p>
                  )}
                  {card.comments && (
                    <p className='text-[#59606E] text-base font-normal'>
                      Comments: {card.comments}
                    </p>
                  )}
                </div>
              )}
            </CustomCard>
          ))}
        </div>

        {/* Third Column */}
        <div>
          <CustomCard borderColor="#03EC44">
            <div className='text-left font-bold text-lg text-[#2D3748] pb-4'>
              {thirdColumnForm.title}
            </div>
            <form className='space-y-4'>
              {thirdColumnForm.formFields.map((field, index) => (
                <div key={index}>
                  <label className='text-[#59606E] font-bold'>{field}</label>
                  <input type='text' className='w-full p-2 border border-gray-300 rounded' />
                </div>
              ))}
              <button type='submit' className='bg-[#03EC44] text-white p-2 rounded'>Submit</button>
            </form>
          </CustomCard>
        </div>
      </div>
    </>
  );
};

export default ScreeningSummary;
