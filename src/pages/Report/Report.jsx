


import React from 'react';
import CustomTable from '../../Components/TenantScreening';

const Table = () => {
  // Define an array with statuses for each row
  const statuses = ['Low', 'Medium', 'High', 'Low', 'Medium', 'High'];
  
  const rows = statuses.map((status, index) => ({
    applicant: {
      name: 'Esthera Jackson',
      email: 'esthera@simmmple.com'
    },
    property: {
      location: 'Johannesburg, Gauteng',
      address: '123 Grayston Drive'
    },
    packages: {
      approved: 'Preferental Approved',
      all: 'Legal, Basic, Standard, Premium'
    },
    status,
    date: '2024-09-05'
  }));

  return (<>
    <div className="overflow-x-auto  rounded-xl bg-[#FFFFFF] px-5 py-6 mt-10" >
      <h1 className='text-[#2D3748] text-lg font-bold pb-2'>Sreenings Risk Overview</h1>
      <table className="min-w-full divide-y divide-gray-200 ">
        <thead className="bg-[#FFFFFF]">
          <tr>
            <th className=" py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">APPLICANT</th>
            <th className=" py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">PROPERTY</th>
            <th className=" py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">APPROVED PACKAGES</th>
            <th className=" py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">STATUS</th>
            <th className=" py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Occupation Date</th>
            <th className=" py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider"></th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {rows.map((row, index) => (
            <tr key={index}>
              <td className=" py-3 text-sm text-gray-900">
                <div className="text-[#2D3748] font-bold">{row.applicant.name}</div>
                <div className="text-[#718096]">{row.applicant.email}</div>
              </td>
              <td className=" py-3 text-sm text-gray-900">
                <div className="text-[#2D3748] font-bold">{row.property.location}</div>
                <div className="text-[#718096]">{row.property.address}</div>
              </td>
              <td className=" py-3 text-sm text-gray-900">
                <div className="text-[#2D3748] font-bold">{row.packages.approved}</div>
                <div className="text-[#718096]">{row.packages.all}</div>
              </td>
              <td className=" py-3 text-sm text-gray-900">
                <div className="flex space-x-2">
                  {row.status === 'Low' && (
                    <button className="px-4 py-1 text-white bg-[#03EC44] rounded">Low</button>
                  )}
                  {row.status === 'Medium' && (
                    <button className="px-1 py-1 text-white bg-[#F7B91A] rounded">Medium</button>
                  )}
                  {row.status === 'High' && (
                    <button className="px-4 py-1 text-white bg-[#D8232A] rounded">High</button>
                  )}
                </div>
              </td>
              <td className="px-6 py-3 text-sm text-gray-900">
                <div className="text-[#2D3748] font-bold">{row.date}</div>
              </td>
              <td className="px-6 py-3 text-sm text-gray-900">
                <a href="#" className="text-[#718096] font-bold">View</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div>
        <CustomTable/>
    </div>
    </>
  );
};

export default Table;
