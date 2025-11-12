
export interface Client {
  id: number;
  name: string;
  email: string;
  branchOffice: string;
  phone: string;
  manager: string;
  employee: string;
  status: 'Active' | 'Inactive';
}

export interface Invoice {
  invoiceNo: string;
  invoiceDate: string;
  billedBy: string;
  billedTo: string;
  grossTotal: number;
  netTotal: number;
  amountDue: number;
  lastUpdated: string;
}

export interface Document {
  name: string;
  date: string;
  fileType: string;
}

export interface Notification {
    type: 'document' | 'invoice';
    info: string;
    date: string;
    time: string;
}
