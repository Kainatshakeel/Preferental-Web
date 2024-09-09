import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { HiOutlineDotsVertical } from 'react-icons/hi';

const columns = [
  {
    title: 'APPLICANT',
    dataIndex: 'applicant',
    key: 'applicant',
      className: 'w-[35%]'
  },
  {
    title: 'RENTAL AMOUNT',
    dataIndex: 'amount',
    key: 'amount',
    className: 'w-[20%]'
  },
  {
    title: 'STATUS',
    dataIndex: 'status',
    key: 'status',
     className: 'w-[20%]'
  },
  {
    title: 'COMPLETION',
    key: 'completion',
    dataIndex: 'completion',
      className: 'w-[20%]',
    render: (completion) => (
      <div className="w-32 flex flex-col ">
        <span className="mb-1 text-[#03EC44] ">{completion}%</span>
        <div className="w-full bg-gray-200 rounded-full h-1 relative">
          <div
            className="bg-[#03EC44] h-1 rounded-full"
            style={{ width: `${completion}%` }}
          ></div>
        </div>
      </div>
    ),
  },
  {
    title: '',
    dataIndex: 'edit',
    key: 'edit',
      className: 'w-[20%]',
    render: (dots) => (<HiOutlineDotsVertical className='text-[#A0AEC0] font-bold' />),
  
  }, 

];

const data = [
  {
    key: '1',
    applicant: 'John',
   
    amount: 'R 12 500.00',
    status: 'Pending',
    completion: 50,
  },
  {
    key: '2',
    applicant: 'Smith',
    amount: 'R 12 500.00',
    status: 'Canceled',
    completion: 10,
  },
  {
    key: '3',
    applicant: 'John Smith',
   
    amount: 'R 12 500.00',
    status: 'Completed',
    completion: 100,
  },
];

const CustomTable = () => {
  return (

    <div className="overflow-x-auto rounded-xl bg-[#FFFFFF] px-5 py-6 mt-5">
        <h1 className='text-[#2D3748] text-lg font-bold pb-2'>All Tenant Screenings</h1>
        <p className='flex items-center gap-1'> <FaCheckCircle className='text-[#68D391]' /><span className='text-[#A0AEC0] font-bold'>30 done</span> <span className='text-[#A0AEC0]'>this month</span></p>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-white font-bold">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={` py-3  text-left text-[10px] m-auto p-auto font-bold text-[#A0AEC0] uppercase tracking-wider ${col.className}`}>
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row) => (
            <tr key={row.key}>
              {columns.map((col) => (
                <td key={col.key} className={` py-4 pr-8 text-sm text-[#2D3748] xs:px-6 font-bold ${col.className}`}>
                  {col.render ? col.render(row[col.dataIndex], row) : row[col.dataIndex]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CustomTable;
