
import React from 'react';
import Icon from './Icon';
import type { Client } from '../types';
import { DUMMY_CLIENTS } from '../constants';

interface ClientsListProps {
  setActiveView: (view: 'ClientDetails' | 'CreateClient') => void;
}

const ClientsList: React.FC<ClientsListProps> = ({ setActiveView }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 md:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icon icon="search" className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search Clients with their names, email, manager, employee & invoice no."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              Search
            </button>
            <button
              onClick={() => setActiveView('CreateClient')}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              + Create Client
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Clients</h3>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <span className="h-3 w-3 bg-green-500 rounded-full"></span>
              <span>Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="h-3 w-3 bg-red-500 rounded-full"></span>
              <span>Inactive</span>
            </div>
            <button className="text-gray-500 hover:text-gray-700">
              <Icon icon="filter" className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">S.No</th>
                <th scope="col" className="px-6 py-3">Client Name</th>
                <th scope="col" className="px-6 py-3">Branch Office</th>
                <th scope="col" className="px-6 py-3">Phone</th>
                <th scope="col" className="px-6 py-3">Manager</th>
                <th scope="col" className="px-6 py-3">Employee</th>
                <th scope="col" className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {DUMMY_CLIENTS.map((client, index) => (
                <tr key={client.id} className="bg-white border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{index + 1}.</td>
                  <td className="px-6 py-4 font-medium text-gray-900" onClick={() => setActiveView('ClientDetails')} style={{cursor: 'pointer'}}>
                    <div className="flex items-center">
                      <div className={`h-2.5 w-2.5 rounded-full mr-2 ${client.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <div>
                        <div>{client.name}</div>
                        <div className="text-xs text-gray-500">{client.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{client.branchOffice}</td>
                  <td className="px-6 py-4">{client.phone}</td>
                  <td className="px-6 py-4">{client.manager}</td>
                  <td className="px-6 py-4">{client.employee}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <button className="text-blue-600 hover:text-blue-800"><Icon icon="pencil" className="w-5 h-5"/></button>
                      <button className="text-yellow-600 hover:text-yellow-800"><Icon icon="documents" className="w-5 h-5"/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="flex justify-end items-center mt-4 text-sm text-gray-600">
          <span>Rows Per Page: 5</span>
          <span className="mx-4">1-5 of 1019</span>
          <div className="flex items-center space-x-2">
            <button className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50" disabled>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
            </button>
            <button className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50" disabled>
              <Icon icon="chevronLeft" className="h-5 w-5" />
            </button>
            <button className="p-1 rounded-md hover:bg-gray-100">
              <Icon icon="chevronRight" className="h-5 w-5" />
            </button>
             <button className="p-1 rounded-md hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientsList;
