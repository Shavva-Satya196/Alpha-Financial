
import React, { useState } from 'react';
import Icon from './Icon';

type View = 'Dashboard' | 'Clients' | 'ClientDetails' | 'EditClient' | 'CreateClient' | 'Invoice' | 'Documents' | 'Employee' | 'Reports' | 'Referral Program' | 'Time Sheet' | 'Manage Client Sheet';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

interface NavItem {
  name: View;
  icon: string;
  subItems?: { name: View }[];
}

const navItems: NavItem[] = [
  { name: 'Dashboard', icon: 'dashboard' },
  // FIX: Corrected the name properties to match the 'View' type for type safety.
  { name: 'Clients', icon: 'client', subItems: [{ name: 'Clients' }, { name: 'EditClient' }, { name: 'CreateClient' }] },
  { name: 'Invoice', icon: 'invoice' },
  { name: 'Documents', icon: 'documents' },
  { name: 'Employee', icon: 'employee' },
  { name: 'Reports', icon: 'reports' },
  { name: 'Referral Program', icon: 'referral' },
  { name: 'Time Sheet', icon: 'timesheet' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const [isClientOpen, setClientOpen] = useState(true);

  const isActive = (name: string) => {
    // FIX: Updated name check from 'Client' to 'Clients' to align with changes in navItems.
    if (name === 'Clients') {
      return ['Clients', 'EditClient', 'CreateClient', 'ClientDetails'].includes(activeView);
    }
    return activeView === name;
  };
  
  const isSubItemActive = (name: View) => {
     if(name === 'Clients' && activeView === 'ClientDetails') return true;
     return activeView === name;
  }

  return (
    <div className="w-64 bg-white flex-shrink-0 border-r border-gray-200 flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-800">FINLOTAX</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <div key={item.name}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (item.subItems) {
                  setClientOpen(!isClientOpen);
                } else {
                  setActiveView(item.name as View);
                }
              }}
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                isActive(item.name)
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon icon={item.icon} className="h-5 w-5 mr-3" />
              <span>{item.name === 'EditClient' ? 'Edit Client' : item.name === 'CreateClient' ? 'Create Client' : item.name}</span>
              {item.subItems && (
                <Icon icon={isClientOpen ? 'chevronUp' : 'chevronDown'} className="h-4 w-4 ml-auto" />
              )}
            </a>
            {item.subItems && isClientOpen && (
              <div className="mt-2 pl-8 space-y-1">
                {item.subItems.map((subItem) => (
                  <a
                    href="#"
                    key={subItem.name}
                    onClick={(e) => { e.preventDefault(); setActiveView(subItem.name as View) }}
                    className={`block px-4 py-2 text-sm rounded-lg ${
                      isSubItemActive(subItem.name as View)
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {subItem.name === 'EditClient' ? 'Edit Client' : subItem.name === 'CreateClient' ? 'Create Client' : subItem.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
        <div className="border-t border-gray-200 pt-4 mt-4">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveView('Manage Client Sheet');
              }}
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                isActive('Manage Client Sheet')
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon icon="settings" className="h-5 w-5 mr-3" />
              <span>Manage Client Sheet</span>
            </a>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
