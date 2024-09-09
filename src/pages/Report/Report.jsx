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

  return (
    <>
      <div className="overflow-x-auto rounded-xl bg-[#FFFFFF] px-5 py-6 mt-10">
        <h1 className='text-[#2D3748] text-lg font-bold pb-2'>Screenings Risk Overview</h1>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-[#FFFFFF]">
            <tr className='sm:p-5'>
              <th className="py-3 text-left text-[10px] font-bold text-[#A0AEC0] uppercase tracking-wider">APPLICANT</th>
              <th className="py-3 px-4 m-0 text-left text-[10px] font-bold text-[#A0AEC0] uppercase tracking-wider ">PROPERTY</th>
              <th className="py-3 px-4 m-0 text-left text-[10px] font-bold text-[#A0AEC0] uppercase tracking-wider ">APPROVED PACKAGES</th>
              <th className="py-3 px-4 m-0 text-left text-[10px] font-bold text-[#A0AEC0] uppercase tracking-wider ">STATUS</th>
              <th className="py-3 px-4 m-0 text-left text-[10px] font-bold text-[#A0AEC0] uppercase tracking-wider sm:px-12">Occupation Date</th>
              <th className="py-3 px-4 m-0 text-left text-[10px] font-bold text-[#A0AEC0] uppercase tracking-wider sm:px-12"></th>
            </tr>
          </thead>
          <tbody className=" divide-y divide-gray-200 bg-white p-auto">
            {rows.map((row, index) => (
              <tr key={index}>
                <td className="p-auto m-auto text-xs text-gray-900">
                  <div className="text-[#2D3748]  font-bold">{row.applicant.name}</div>
                  <div className="text-[#718096]">{row.applicant.email}</div>
                </td>
                <td className="p-2 text-sm text-gray-900  sm:px-3">
                  <p className="text-[#2D3748] m-auto p-auto px-2  font-bold">{row.property.location}</p>
                  <p className="text-[#718096] px-2">{row.property.address}</p>
                </td>
                <td className="px-2 m-0 text-sm text-gray-900 sm:px-3">
                  <p className="text-[#2D3748] px-2  font-bold">{row.packages.approved}</p>
                  <p className="text-[#718096] text-sm w-auto sm:w-24 lg:w-auto md:w-auto sm:text-xs px-2">{row.packages.all}</p>
                </td>
                <td className="py-3 text-sm text-gray-900 sm:px-3">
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
                <td className="py-3 text-sm text-gray-900 sm:px-3">
                  <div className="text-[#2D3748] m-0 px-12 font-bold">{row.date}</div>
                </td>
                <td className="py-3 text-sm text-gray-900 xs:px-6 sm:px-3">
                  <a href="#" className="text-[#718096] font-bold">View</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <CustomTable />
      </div>
    </>
  );
};

export default Table;
