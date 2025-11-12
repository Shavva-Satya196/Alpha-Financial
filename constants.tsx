
import React from 'react';
import type { Client, Invoice, Document, Notification } from './types';

export const DUMMY_CLIENTS: Client[] = [
  { id: 1, name: 'Kiran Pasula', email: 'kiranpasula@gmail.com', branchOffice: 'Sunnyvale-USA', phone: '+1(408) 555-9876', manager: 'Rajashree Pawar', employee: 'Ramya Subramanian', status: 'Active' },
  { id: 2, name: 'John Doe', email: 'johndoe@example.com', branchOffice: 'New York-USA', phone: '+1(212) 555-1234', manager: 'Jane Smith', employee: 'Peter Jones', status: 'Active' },
  { id: 3, name: 'Emily White', email: 'emily.white@example.com', branchOffice: 'Chicago-USA', phone: '+1(312) 555-5678', manager: 'Rajashree Pawar', employee: 'Sam Wilson', status: 'Inactive' },
  { id: 4, name: 'Michael Brown', email: 'michael.b@example.com', branchOffice: 'Sunnyvale-USA', phone: '+1(408) 555-8765', manager: 'Rajashree Pawar', employee: 'Ramya Subramanian', status: 'Active' },
  { id: 5, name: 'Jessica Green', email: 'jess.green@example.com', branchOffice: 'Los Angeles-USA', phone: '+1(213) 555-4321', manager: 'Jane Smith', employee: 'Peter Jones', status: 'Active' },
];

export const DUMMY_INVOICES: Invoice[] = Array(8).fill({
  invoiceNo: 'INV-00000302',
  invoiceDate: 'Sep 26 2025',
  billedBy: 'Sudhakar Narayanappa',
  billedTo: 'Kiran Pasula',
  grossTotal: 650.00,
  netTotal: 650.00,
  amountDue: 0,
  lastUpdated: 'Sep 27 2025 02:37',
});

export const DUMMY_DOCUMENTS: Document[] = Array(6).fill({
    name: '2024_Returns',
    date: 'Sep 08 2025 09:28',
    fileType: 'File Folder',
});

export const DUMMY_NOTIFICATIONS: Notification[] = [
    { type: 'document', info: 'Client Kiran Pasula has uploaded new documents', date: 'Sep 08 2025', time: '09:28' },
    { type: 'document', info: 'Client Kiran Pasula has uploaded new documents', date: 'Sep 08 2025', time: '09:28' },
    { type: 'invoice', info: 'INV-00000302 has been created', date: 'Sep 08 2025', time: '09:28' },
    { type: 'document', info: 'Client Kiran Pasula has uploaded new documents', date: 'Sep 08 2025', time: '09:28' },
    { type: 'document', info: 'Client Kiran Pasula has uploaded new documents', date: 'Sep 08 2025', time: '09:28' },
    { type: 'invoice', info: 'INV-00000302 has been created', date: 'Sep 08 2025', time: '09:28' },
    { type: 'document', info: 'Client Kiran Pasula has uploaded new documents', date: 'Sep 08 2025', time: '09:28' },
    { type: 'invoice', info: 'INV-00000302 has been created', date: 'Sep 08 2025', time: '09:28' },
];

export const CLIENT_PERSONAL_DETAILS = {
    Name: 'Kiran Pasula',
    Phone: '669-304-0733',
    Email: 'kiranpasula@gmail.com',
    'Branch Office': 'Sunnyvale - USA',
    Manager: 'Prachi Babu',
    Employee: 'Ramya',
    Address: 'Lorem Ipsum'
};

export const CHART_DATA = [
  { name: 'Jan', TotalInvoice: 220 },
  { name: 'Feb', TotalInvoice: 300 },
  { name: 'Mar', TotalInvoice: 250 },
  { name: 'Apr', TotalInvoice: 400 },
  { name: 'May', TotalInvoice: 350 },
  { name: 'Jun', TotalInvoice: 500 },
  { name: 'Jul', TotalInvoice: 600 },
  { name: 'Aug', TotalInvoice: 780 },
  { name: 'Sep', TotalInvoice: 750 },
  { name: 'Oct', TotalInvoice: 850 },
  { name: 'Nov', TotalInvoice: 950 },
  { name: 'Dec', TotalInvoice: 900 },
];
