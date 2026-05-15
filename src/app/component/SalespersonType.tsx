// -------------------- Interfaces --------------------
export interface Contact {
  salespersonName: string;
  phone: string;
  email: string;
  territory: string;
  manager: string;
}

export interface ContactGridRow {
  companyname: string;
  personname: string;
  phone: string;
  email: string;
  type: string;
}

export interface StaticContactDataType {
  isLoader: boolean;
  isdelLoader: boolean;
  ContactData: {
    contacts: Contact[];
  };
}

export interface MonthlyCollectionData {
  month: string;
  targetQuantity: string;
  collectionTarget: string;
  collectedAmount: string;
  dueAmount: string;
}

export interface TravelLog {
  date: string; // Format: YYYY-MM-DD
  distanceTravelled: string; // in kilometers
  workingHours: string; // in hours
  travelSummary: string;
}

// contactPerformanceData.ts

export interface SalesPerformance {
  rank: number
  employeeCode: string
  salespersonName: string
  managerName: string
  targetQuantity: number
  collectionTarget: any
  achievedAmount: any
  balanceAmount: any
}
