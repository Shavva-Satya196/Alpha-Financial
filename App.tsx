
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ClientsList from './components/ClientsList';
import ClientDetails from './components/ClientDetails';
import Reports from './components/Reports';

type View = 'Dashboard' | 'Clients' | 'ClientDetails' | 'EditClient' | 'CreateClient' | 'Invoice' | 'Documents' | 'Employee' | 'Reports' | 'Referral Program' | 'Time Sheet' | 'Manage Client Sheet';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('Clients');

  const renderContent = () => {
    switch (activeView) {
      case 'Clients':
        return <ClientsList setActiveView={setActiveView} />;
      case 'ClientDetails':
        return <ClientDetails setActiveView={setActiveView} />;
      case 'Reports':
          return <Reports />;
      case 'Dashboard':
      case 'Invoice':
      case 'Documents':
        return <div className="p-8"><h1 className="text-2xl font-bold">{activeView} Page</h1><p>Content for {activeView} goes here.</p></div>
      default:
        return <ClientsList setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
