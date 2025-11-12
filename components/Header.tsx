
import React from 'react';
import Icon from './Icon';

const Header: React.FC = () => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center">
        <button className="text-gray-500 hover:text-gray-700 lg:hidden">
          <Icon icon="menu" className="h-6 w-6" />
        </button>
        <h2 className="text-lg font-semibold text-gray-800 ml-4">Client</h2>
      </div>
      <div className="flex items-center space-x-4">
        <button className="relative text-gray-500 hover:text-gray-700">
          <Icon icon="bell" className="h-6 w-6" />
          <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center">
          <img
            className="h-9 w-9 rounded-full object-cover"
            src="https://picsum.photos/id/237/100/100"
            alt="User avatar"
          />
          <span className="ml-3 text-sm font-medium text-gray-700">Rohit Kumar</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
