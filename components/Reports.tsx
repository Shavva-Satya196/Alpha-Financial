
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, TooltipProps } from 'recharts';
import { CHART_DATA } from '../constants';
import Icon from './Icon';

const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-semibold text-gray-700 text-sm">{`Total Invoice`}</p>
        <p className="text-gray-500 text-xs">{label}</p>
        <p className="text-lg font-bold text-gray-900">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const defaultReportHeaders = ['Date', 'Customer ID', 'Client Name', 'Invoice No.', 'Email', 'Phone', 'Handled By', 'Location'];

interface ReportSectionProps {
  title: string;
  children: React.ReactNode;
  headers?: string[];
}

const ReportSection: React.FC<ReportSectionProps> = ({ title, children, headers = defaultReportHeaders }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm mt-6">
    <h3 className="text-lg font-semibold mb-4">{title}</h3>
    {children}
    <div className="overflow-x-auto mt-4">
        <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
                {headers.map(h => (
                    <th key={h} scope="col" className="px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
            </tr>
            </thead>
            <tbody>
                <tr className="bg-white">
                    <td colSpan={headers.length} className="text-center py-10 text-gray-500">No data available</td>
                </tr>
            </tbody>
        </table>
    </div>
  </div>
);

const DateRangePicker: React.FC = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
            <label className="text-sm font-medium text-gray-600 mb-1 block">Start Date</label>
            <input type="text" className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="Select date"/>
            <div className="absolute inset-y-0 right-0 top-6 pr-3 flex items-center pointer-events-none">
                <Icon icon="calendar" className="h-5 w-5 text-gray-400" />
            </div>
        </div>
        <div className="relative">
            <label className="text-sm font-medium text-gray-600 mb-1 block">End Date</label>
            <input type="text" className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500" placeholder="Select date" />
             <div className="absolute inset-y-0 right-0 top-6 pr-3 flex items-center pointer-events-none">
                <Icon icon="calendar" className="h-5 w-5 text-gray-400" />
            </div>
        </div>
    </div>
);


const Reports: React.FC = () => {
  return (
    <div>
        <h2 className="text-2xl font-bold mb-6">Reports</h2>
        <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Total Invoice / Contract</h3>
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    <button className="px-3 py-1 text-sm bg-white text-blue-600 rounded-md shadow-sm">Monthly</button>
                    <button className="px-3 py-1 text-sm text-gray-600 rounded-md">Yearly</button>
                    <button className="px-3 py-1 text-sm text-gray-600 rounded-md">Daily</button>
                </div>
            </div>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <LineChart data={CHART_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                        <YAxis tickLine={false} axisLine={false} tick={{fill: '#6B7280', fontSize: 12}} />
                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3B82F6', strokeWidth: 1, strokeDasharray: '3 3' }} />
                        <Line type="monotone" dataKey="TotalInvoice" stroke="#82ca9d" fill="#82ca9d" strokeWidth={2} dot={false} activeDot={{ r: 8, stroke: '#fff', strokeWidth: 2, fill: '#82ca9d' }} />
                         <defs>
                            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.4}/>
                                <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
        
        <ReportSection title="Collection/ Invoice Reports">
            <DateRangePicker />
        </ReportSection>
        
        <ReportSection title="Revenue by Associate(Employee)">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative md:col-span-2">
                    <DateRangePicker />
                </div>
                <div className="relative">
                    <label className="text-sm font-medium text-gray-600 mb-1 block">Employee</label>
                    <select className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500">
                        <option>Select Employee</option>
                        <option>Ramya Subramanian</option>
                        <option>Peter Jones</option>
                    </select>
                </div>
             </div>
        </ReportSection>
        
        <ReportSection 
            title="Revenue by Associate(Employee)"
            headers={['Date', 'Customer ID', 'Client Name', 'Contract No./Invoice No.', 'Email', 'Phone', 'Handled By', 'Location', 'Type']}
        >
            <DateRangePicker />
        </ReportSection>

    </div>
  );
};

export default Reports;
