import React from "react";
import CustomCard from "../../Components/cardComponent/Card";
import { FaCheckCircle } from "react-icons/fa";
import { Button, Progress } from "antd";
import { FaRegCircleUser } from "react-icons/fa6";
import CreditScore from "./CreditScore";
import { TfiArrowCircleRight } from "react-icons/tfi";
import { IoChevronForwardCircleOutline } from "react-icons/io5";

const ScreeningSummary = () => {
  // Data for cards in each column
  const firstColumnData = [
    {
      title: "Main Applicant",
      name: "John Smith",
      details: [
        { label: "Identification Number", value: "8502021234087" },
        { label: "First Name", value: "John" },
        { label: "Gender", value: "Male" },
        { label: "Residential Address", value: "123 Main Street" },
        { label: "Deceased Date", value: "N/A" },

        { label: "Last Name", value: "Smith" },
        { label: "Marital Status", value: "Single" },
      ],
      borderColor: null,
      checkIcon: false,
      height: 370, // Specific height for "Main Applicant"
    },
    {
      title: "Identification Verification",
      status: "Verified",
      comments:
        "The South African ID number 8502021234087 is valid and matches the records from the Department of Home Affairs.",
      borderColor: "#03EC44",
      checkIcon: true,
      height: 270, // Default height for other cards
    },
    {
      title: "Credit Report",
      status: "Good",
      creditScore: "674",
      adverseInfo: "None",
      comments:
        "No adverse information found on the credit report. Credit history is positive.",
      borderColor: "#03EC44",
      checkIcon: true,
      height: 270, // Default height for other cards
    },
    {
      title: "Occupants and Pets",
      status: "Complete",
      additionalOccupants: "1",
      pets: "None",
      comments: "One additional occupant or pet indicated.",
      borderColor: "#03EC44",
      checkIcon: true,
      height: 270, // Default height for other cards
    },
  ];

  const secondColumnData = [
    {
      title: "Screening Summary",
      applicant: "John Smith",
      idNumber: "850202 1234 08",
      creditScore: "674",
      progress: 50, // Progress value (for example, 70%)
      checkIcon: false,
      height: 370, // Specific height for "Screening Summary"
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
      height: 270, // Default height for other cards
    },
    {
      title: "Affordability Check",
      status: "Complete",
      comments: "Affordability assessment passed.",
      borderColor: "#03EC44",
      checkIcon: true,
      height: 270, // Default height for other cards
    },
  ];

  const thirdColumnForm = {
    title: "Credit Score",
    progress: 50,
    height: 940, // Default height for the form card
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 ">
        {/* First Column */}
        <div className="flex flex-col gap-4">
          {firstColumnData.map((card, index) => (
            <CustomCard
              key={index}
              height={card.height}
              borderColor={card.borderColor}
            >
              <div className="flex justify-between">
                <div className="font-bold text-lg text-[#2D3748] pb-2">
                  {card.title}
                </div>
                {card.checkIcon && (
                  <FaCheckCircle className="text-[#03EC44] text-2xl" />
                )}
              </div>
              {index === 0 ? (
                <>
                  <div className="bg-[#F6F6F6] p-3 mt-4 rounded-lg text-[#8F9098]">
                    {card.name}
                  </div>
                  <div className="flex justify-between pr-2 pl-2 mt-4 rounded-lg">
                    <div>
                      {card.details.slice(0, 4).map((detail, i) => (
                        <div key={i} className="mt-2">
                          <div className="text-[#515B6D] font-bold">
                            {detail.label}
                          </div>
                          <div className="text-[#59606E]">{detail.value}</div>
                        </div>
                      ))}
                    </div>
                    <div>
                      {card.details.slice(4).map((detail, i) => (
                        <div key={i} className="mt-2">
                          <div className="text-[#515B6D] font-bold">
                            {detail.label}
                          </div>
                          <div className="text-[#59606E]">{detail.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-4">
                  <p className="text-[#59606E] text-base font-bold">
                    Status:
                    <span className="text-[#59606E] text-base font-normal">
                      {" "}
                      {card.status}
                    </span>
                  </p>
                  {card.creditScore && (
                    <p className="text-[#59606E] text-base font-normal">
                      Credit Score: {card.creditScore}
                    </p>
                  )}
                  {card.adverseInfo && (
                    <p className="text-[#59606E] text-base font-bold">
                      Adverse Information:
                      <span className="text-[#59606E] text-base font-normal">
                        {" "}
                        {card.adverseInfo}
                      </span>
                    </p>
                  )}
                  {card.additionalOccupants && (
                    <p className="text-[#59606E] text-base font-bold">
                      Additional Occupants:
                      <span className="text-[#59606E] text-base font-normal">
                        {" "}
                        {card.additionalOccupants}
                      </span>
                    </p>
                  )}
                  {card.pets && (
                    <p className="text-[#59606E] text-base font-bold">
                      Pets:
                      <span className="text-[#59606E] text-base font-normal">
                        {" "}
                        {card.pets}
                      </span>
                    </p>
                  )}
                  <p className="text-[#59606E] text-base font-bold">
                    Comments:
                    <span className="text-[#59606E] text-base font-normal">
                      {" "}
                      {card.comments}
                    </span>
                  </p>
                </div>
              )}
            </CustomCard>
          ))}
        </div>

        {/* Second Column */}
        <div className="flex flex-col gap-4">
          {secondColumnData.map((card, index) => (
            <CustomCard
              key={index}
              height={card.height}
              borderColor={card.borderColor}
            >
              <div className="flex justify-between">
                <div className="text-left font-bold text-lg text-[#2D3748] pb-4">
                  {card.title}
                </div>
                {card.checkIcon && (
                  <FaCheckCircle className="text-[#03EC44] text-2xl" />
                )}
              </div>
              {card.title === "Screening Summary" && (
                <>
                  <p className="text-[#59606E] text-base leading-4 font-bold">
                    Applicant:{" "}
                    <span className="text-[#59606E] leading-5 text-base font-normal">
                      {card.applicant}
                    </span>
                  </p>
                  <p className="text-[#59606E] text-base leading-4 font-bold">
                    Identification Number:{" "}
                    <span className="text-[#59606E] leading-5 text-base font-normal">
                      {card.idNumber}
                    </span>
                  </p>
                  <p className="text-[#59606E] text-base leading-4 font-bold">
                    Credit Score:{" "}
                    <span className="text-[#59606E] leading-4 text-base font-normal">
                      {card.creditScore}
                    </span>
                  </p>
                  {/* Progress Circle */}
                  <div className="mt-8 bg-[#F6F6F6] rounded-2xl 2xl:text-lg w-[25vw]  p-2 flex items-center flex-1 gap-2">
                    <div>
                      <div className="relative w-fit">
                        <Progress
                          type="circle"
                          size={"small"}
                          strokeColor={"#0D63C9"}
                          showInfo={false}
                          strokeLinecap={"square"}
                          trailColor={"#03EC44"}
                          strokeWidth={16}
                          percent={card.progress}
                        />
                        <FaRegCircleUser className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#E6E6E6] text-4xl" />
                      </div>
                      <p className="text-[#03EC44] pt-1">Low Risk</p>
                    </div>

                    <div>
                      <h3 className="font-bold text-[#515B6D]">
                        Suitability as a Tenant
                      </h3>
                      <p className="flex-0.7 leading-4 text-[#515B6D]">
                        John Smith is a highly suitable candidate for tenancy.
                        Overall, John Smith presents a low-risk profile with
                        verified credentials, stable employment, and positive
                        rental history, making him an excellent candidate for
                        tenancy.
                      </p>
                    </div>
                  </div>
                </>
              )}

              {card.title === "Employment Verification" ||
              card.title === "Affordability Check" ? (
                <>
                  <p className="text-[#59606E] text-base font-bold leading-5">
                    Status:
                    <span className="text-[#59606E] text-base leading-4 font-normal">
                      {" "}
                      {card.status}
                    </span>
                  </p>
                  {card.employer && (
                    <p className="text-[#59606E] text-base leading-5 font-bold">
                      Current Employer:
                      <span className="text-[#59606E] leading-4 font-normal">
                        {" "}
                        {card.employer}
                      </span>
                    </p>
                  )}
                  {card.position && (
                    <p className="text-[#59606E] text-base leading-5 font-bold">
                      Position:
                      <span className="text-[#59606E] font-normal">
                        {" "}
                        {card.position}
                      </span>
                    </p>
                  )}
                  {card.employeeNumber && (
                    <p className="text-[#59606E] text-base leading-5 font-bold">
                      Employee Number:
                      <span className="text-[#59606E] font-normal">
                        {" "}
                        {card.employeeNumber}
                      </span>
                    </p>
                  )}
                  {card.income && (
                    <p className="text-[#59606E] text-base  leading-5 font-bold">
                      Net Monthly Income (After Deductions):
                      <span className="text-[#59606E] font-normal">
                        {" "}
                        {card.income}
                      </span>
                    </p>
                  )}
                  {card.yearsOfEmployment && (
                    <p className="text-[#59606E] leading-5 text-base font-bold">
                      Years of Employment:
                      <span className="text-[#59606E] font-normal">
                        {" "}
                        {card.yearsOfEmployment}
                      </span>
                    </p>
                  )}
                  <p className="text-[#59606E] leading-4 text-base font-bold">
                    Comments:
                    <span className="text-[#59606E] text-base leading-5 font-normal">
                      {" "}
                      {card.comments}
                    </span>
                  </p>
                </>
              ) : null}
            </CustomCard>
          ))}
        </div>

        {/* Third Column */}
        <div className="flex flex-col gap-4">
          <CustomCard height={thirdColumnForm.height} borderColor={null}>
            <div className="text-left font-bold text-lg text-[#2D3748] pb-4">
              {thirdColumnForm.title}
            </div>
            <div className="">
              <CreditScore />
              <div className="mt-10 bg-[#F6F6F6] rounded-2xl p-2 flex items-center flex-1 gap-2">
                <div>
                  <div className="relative w-fit">
                    <Progress
                      type="circle"
                      size={"small"}
                      strokeColor={"#0D63C9"}
                      showInfo={false}
                      strokeLinecap={"square"}
                      trailColor={"#03EC44"}
                      strokeWidth={16}
                      percent={50}
                    />
                    <FaRegCircleUser className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#E6E6E6] text-4xl" />
                  </div>
                  <p className="text-[#03EC44] font-bold pl-3 pt-1">Good</p>
                </div>

                <div className="flex-0.7 leading-4 text-[#515B6D]">
                  The credit score meets the requirements. You have a good
                  credit history, which positively impacts your screening. You
                  can now proceed to the next step of the screening process.
                </div>
              </div>
            </div>
          </CustomCard>
          <div className="flex flex-col gap-4 justify-end items-center text-center">
            <Button className="bg-[#4BC3F9] text-white py-5 px-10">
              {" "}
              Download PDF Report <IoChevronForwardCircleOutline />
            </Button>
            <div className="flex  items-center py-2 px-4 rounded-full  bg-white text-center">
              <div className="flex-grow border-t border-gray-300 h-1 w-20"></div>
              <span className="mx-4 text-gray-500">OR</span>
              <div className="flex-grow border-t border-gray-300 h-1 w-20"></div>
            </div>

            <input
              type="text"
              className="mx-4 px-10 py-2 border border-gray-300 rounded-xl"
              placeholder="james@agent.com"
            />
            <Button className="text-white bg-[#0D63C9] ml-32 ">
              Email Report
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ScreeningSummary;
