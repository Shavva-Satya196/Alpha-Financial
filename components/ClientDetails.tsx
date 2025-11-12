
import React, { useState } from 'react';
import Icon from './Icon';
import { DUMMY_INVOICES, DUMMY_DOCUMENTS, DUMMY_NOTIFICATIONS, CLIENT_PERSONAL_DETAILS } from '../constants';

type Tab = 'Personal Details' | 'Invoices' | 'Documents' | 'Signature' | 'Notification';
type DocumentTab = 'Sent' | 'Received' | 'Office Purpose';

interface ClientDetailsProps {
    setActiveView: (view: 'Clients') => void;
}


const PersonalDetailsTab: React.FC = () => (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
        {Object.entries(CLIENT_PERSONAL_DETAILS).map(([key, value]) => (
            <div key={key} className="flex text-sm">
                <span className="w-28 font-semibold text-gray-600">{key}:</span>
                <span className="text-gray-800">{value}</span>
            </div>
        ))}
    </div>
);

const InvoicesTab: React.FC = () => (
    <div className="p-2 sm:p-4">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        {['Invoice No.', 'Invoice Date', 'Billed By', 'Billed To', 'Gross Total', 'Net Total', 'Amount Due', 'Last Updated', 'Action'].map(h => <th key={h} scope="col" className="px-4 py-3 whitespace-nowrap">{h}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {DUMMY_INVOICES.map((invoice, index) => (
                        <tr key={index} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-4 py-4">{invoice.invoiceNo}</td>
                            <td className="px-4 py-4">{invoice.invoiceDate}</td>
                            <td className="px-4 py-4">{invoice.billedBy}</td>
                            <td className="px-4 py-4">{invoice.billedTo}</td>
                            <td className="px-4 py-4">${invoice.grossTotal.toFixed(2)}</td>
                            <td className="px-4 py-4">${invoice.netTotal.toFixed(2)}</td>
                            <td className="px-4 py-4">${invoice.amountDue.toFixed(2)}</td>
                            <td className="px-4 py-4">{invoice.lastUpdated}</td>
                            <td className="px-4 py-4">
                                <div className="flex items-center space-x-2 text-gray-500">
                                    <button className="hover:text-blue-600"><Icon icon="print" className="w-5 h-5" /></button>
                                    <button className="hover:text-blue-600"><Icon icon="mail" className="w-5 h-5" /></button>
                                    <button className="hover:text-blue-600"><Icon icon="pencil" className="w-5 h-5" /></button>
                                    <button className="hover:text-green-600"><Icon icon="dollar" className="w-5 h-5" /></button>
                                    <button className="hover:text-red-600"><Icon icon="trash" className="w-5 h-5" /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <PaginationControls />
    </div>
);

const DocumentsTab: React.FC = () => {
    const [activeDocTab, setActiveDocTab] = useState<DocumentTab>('Sent');
    const docTabs: DocumentTab[] = ['Sent', 'Received', 'Office Purpose'];

    return (
        <div className="p-4 sm:p-6">
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-6">
                    {docTabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveDocTab(tab)}
                            className={`whitespace-nowrap pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${activeDocTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>
            <div className="mt-4">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3">Document</th>
                                <th scope="col" className="px-6 py-3">Date</th>
                                <th scope="col" className="px-6 py-3">File Type</th>
                                <th scope="col" className="px-6 py-3">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {DUMMY_DOCUMENTS.map((doc, index) => (
                                <tr key={index} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900 flex items-center"><Icon icon="folder" className="h-5 w-5 mr-2 text-yellow-500"/>{doc.name}</td>
                                    <td className="px-6 py-4">{doc.date}</td>
                                    <td className="px-6 py-4">{doc.fileType}</td>
                                    <td className="px-6 py-4"><button className="text-gray-500 hover:text-blue-600"><Icon icon="download" className="w-5 h-5" /></button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            <PaginationControls />
        </div>
    );
};

const NotificationTab: React.FC = () => (
    <div className="p-2 sm:p-4">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-3">Info</th>
                        <th scope="col" className="px-6 py-3">Date</th>
                        <th scope="col" className="px-6 py-3">Time</th>
                    </tr>
                </thead>
                <tbody>
                    {DUMMY_NOTIFICATIONS.map((item, index) => (
                        <tr key={index} className="bg-white border-b hover:bg-gray-50">
                            <td className="px-6 py-4 flex items-center">
                                <Icon icon={item.type === 'document' ? 'info' : 'invoice'} className="w-5 h-5 mr-3 text-gray-400" />
                                {item.info}
                            </td>
                            <td className="px-6 py-4">{item.date}</td>
                            <td className="px-6 py-4">{item.time}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);


const PaginationControls: React.FC = () => (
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
);


const ClientDetails: React.FC<ClientDetailsProps> = ({ setActiveView }) => {
  const [activeTab, setActiveTab] = useState<Tab>('Invoices');
  const tabs: Tab[] = ['Personal Details', 'Invoices', 'Documents', 'Signature', 'Notification'];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Personal Details':
        return <PersonalDetailsTab />;
      case 'Invoices':
        return <InvoicesTab />;
      case 'Documents':
        return <DocumentsTab />;
      case 'Notification':
        return <NotificationTab />;
      case 'Signature':
        return <div className="p-6">Signature content goes here.</div>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center text-sm text-gray-500">
        <a href="#" onClick={(e) => { e.preventDefault(); setActiveView('Clients'); }} className="hover:text-blue-600">Client</a>
        <Icon icon="chevronRight" className="h-4 w-4 mx-1" />
        <span className="font-medium text-gray-700">Kiran Pasula</span>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-4 sm:space-x-8 px-4 sm:px-6">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab 
                  ? 'border-blue-500 text-blue-600' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
        <div>{renderTabContent()}</div>
      </div>
    </div>
  );
};

export default ClientDetails;
