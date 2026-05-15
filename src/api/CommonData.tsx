import { HostItem } from "@/app/component/ContactType";
import { useEffect } from "react";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { toast } from "react-toastify";
import { ContactGridRow, MonthlyCollectionData, SalesPerformance, StaticContactDataType, TravelLog } from "@/app/component/SalespersonType";
import { MdMessage, MdGroups, MdOutlineArticle } from 'react-icons/md';

export const navigation = [
  { name: 'Home', href: '/home', current: true },
  { name: 'Contacts', href: '/contact', current: false },
  // { name: 'Salesperson', href: '/salesperson', current: false },
  // { name: 'Task', href: '/task', current: false },
  { name: 'Activities', href: '/activities', current: false },
  { name: 'Tracking', href: '/tracking', current: false },
  { name: 'Attendance', href: '/attendance', current: false },
  { name: 'Dashboard', href: '/dashboard', current: false },
];

export const whatnavItems = [
  { name: 'Messages', href: '/whatsapp/messages', icon: MdMessage, status: true, path: ['/whatsapp/messages', '/whatsapp/createmessage'] },
  { name: 'Groups', href: '/whatsapp/groups', icon: MdGroups, status: true, path: ['/whatsapp/groups', '/whatsapp/creategroup'] },
  { name: 'Templates', href: '/whatsapp/template', icon: MdOutlineArticle, status: true, path: ['/whatsapp/template', '/whatsapp/createtemplate'] },
];

export const ContactType: HostItem[] = [
  { lable: "Customer", value: "customer" },
  { lable: "Fabricator", value: "fabricator" },
  { lable: "Dealer", value: "dealer" },
  { lable: "Engineers", value: "engineers" },
  { lable: "Masons", value: "masons" },
]


// hooks
export const filterId = (selectedCell: any[]) => {
  return selectedCell?.map((item: any) => { return item?.id })?.join()
}

export const dataFilter = (options: any[], searchValue: string = '', fields: string[] = []) => {
  return options?.filter((option: any) => {
    // Check if any field in the option matches the search value
    return fields?.some((field: any) => {
      // Perform filtering logic for each field
      const fieldValue = option?.[field] || '';
      return fieldValue?.toLowerCase().indexOf(searchValue?.toLowerCase()) > -1;
    });
  });
};

export const extractFilename = (url: any) => {
  const pathname = new URL(url).pathname;
  // Extract filename from pathname
  const filename = pathname.substring(pathname.lastIndexOf('/') + 1);
  return decodeURIComponent(filename);
}

export const formatIndianCurrency = (value: number): string => {
  if (value) {
    if (value >= 1_00_00_000) return (value / 1_00_00_000).toFixed(1) + "Cr";
    if (value >= 1_00_000) return (value / 1_00_000).toFixed(1) + "L";
    if (value >= 1_000) return (value / 1_000).toFixed(1) + "K";
    return value?.toString();
  }
  else {
    return "0";
  }
};

export const MONTHS = [
  { label: "Jan", value: 1 },
  { label: "Feb", value: 2 },
  { label: "Mar", value: 3 },
  { label: "Apr", value: 4 },
  { label: "May", value: 5 },
  { label: "Jun", value: 6 },
  { label: "Jul", value: 7 },
  { label: "Aug", value: 8 },
  { label: "Sep", value: 9 },
  { label: "Oct", value: 10 },
  { label: "Nov", value: 11 },
  { label: "Dec", value: 12 },
];



type Ref<T> = React.RefObject<T>;

type EventHandler = (event: MouseEvent | TouchEvent) => void;

export function useOnClickOutsideMultiple(refs: Ref<any>[], handler: EventHandler): void {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      // Check if the event target is not contained in any of the refs
      if (refs.every(ref => !ref.current || !ref.current.contains(event.target as Node))) {
        handler(event);
      }
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [refs, handler]);
}



export const downloadExcel = (data: any[], name?: string) => {
  try {
    // Pre-process data to ensure Date & Time is treated as text
    const processedData = data.map(item => {
      if (item["Date & Time"]) {
        return {
          ...item,
          "Date & Time": `'${item["Date & Time"]}` // Add single quote prefix to force text
        };
      }
      return item;
    });
    
    const worksheet = XLSX.utils.json_to_sheet(processedData);
    if (name === 'contact') {
      worksheet['!cols'] = [
        { wch: 25 },
        { wch: 25 },
        { wch: 15 },
        { wch: 30 },
        { wch: 15 },
        { wch: 25 },
      ];
    } else if (name === 'activities') {
      worksheet['!cols'] = [
        { wch: 15 },
        { wch: 20 },
        { wch: 28 },
        { wch: 32 },
        { wch: 20 },
      ];
    } else if (name === 'activitie details') {
      worksheet['!cols'] = [
        { wch: 25 },
        { wch: 20 },
        { wch: 15 },
        { wch: 28 },
        { wch: 30 },
        { wch: 20 },
        { wch: 20 },
        { wch: 60 },
      ];
    } else if (name === 'all user activitie details') {
      worksheet['!cols'] = [
        { wch: 25 },
        { wch: 20 },
        { wch: 15 },
        { wch: 28 },
        { wch: 30 },
        { wch: 20 },
        { wch: 20 },
        { wch: 60 },
      ];
    } else if (name === 'tracking') {
      worksheet['!cols'] = [
        { wch: 25 },
        { wch: 20 },
        { wch: 50 },
        { wch: 15 },
        { wch: 20 },
        { wch: 20 },
      ];
    } else if (name === 'attendance') {
      worksheet['!cols'] = [
        { wch: 25 },
        { wch: 20 },
        { wch: 20 },
        { wch: 20 },
      ];
    } else if (name === 'Follow Ups') {
      worksheet['!cols'] = [
        { wch: 20 },
        { wch: 20 },
        { wch: 15 },
        { wch: 15 },
        { wch: 10 },
        { wch: 80 },
      ];
    } else if (name === 'Overall Project Sale in Quantity' || name === 'Overall Project Revenue' || name === 'Sales Revenue Distribution' || name === 'Sales Quantity Revenue Distribution' || name === 'Overall Distance' || name === 'Overall Revenue' || name === 'Overall Sale' || name === 'Quantity target achievement % by Salesperson' || name === 'Collection target achievement % by Salesperson') {
      worksheet['!cols'] = [
        { wch: 40 },
        { wch: 15 }
      ];
    } else if (name === 'Cluster-wise Total target vs Achieved - Quantity' || name === 'Cluster-wise Total target vs Achieved - Collection' || name === 'Salespersons Quantity - Target vs Achieved' || name === 'Salespersons Collection - Target vs Achieved') {
      worksheet['!cols'] = [
        { wch: 40 },
        { wch: 15 },
        { wch: 15 },
      ];
    } else if (name === 'Overall Enrollment') {
      worksheet['!cols'] = [
        { wch: 40 },
        { wch: 15 },
        { wch: 15 },
        { wch: 15 },
        { wch: 15 },
        { wch: 15 }
      ];
    } else if (name === 'Users List') {
      worksheet['!cols'] = [
        { wch: 15 },
        { wch: 15 },
        { wch: 20 },
        { wch: 22 },
        { wch: 20 },
        { wch: 20 },
        { wch: 25 },
        { wch: 20 },
        { wch: 20 },
      ];
    }
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    const csvOutput = XLSX.write(workbook, { bookType: 'csv', type: 'string' });
    const fileType = 'text/csv;charset=utf-8;';
    const file = new Blob([csvOutput], { type: fileType });
    saveAs(file, `${name}.csv`);
  } catch (error) {
    console.error('Error generating Excel:', error);
  }
};

export const downloadMultiExcel = (
  datasets: { data: any[]; title: string }[], // multiple datasets
  name?: string
) => {
  try {
    const worksheet = XLSX.utils.aoa_to_sheet([]); // start empty

    let rowIndex = 0;

    datasets.forEach((dataset, i) => {
      // Add table header (title row)
      XLSX.utils.sheet_add_aoa(worksheet, [[`--- ${dataset.title} ---`]], {
        origin: { r: rowIndex, c: 0 },
      });
      rowIndex += 1;

      // Convert dataset to sheet and append
      const tempSheet = XLSX.utils.json_to_sheet(dataset.data, { skipHeader: false });
      XLSX.utils.sheet_add_json(worksheet, dataset.data, {
        origin: { r: rowIndex, c: 0 },
        skipHeader: false,
      });

      // Update rowIndex (data rows + header)
      rowIndex += dataset.data.length + 2; // +2 = spacing
    });

    // Apply column widths depending on main `name`
    if (name === "Top 3 & Bottom 3 Performers Quantity target" || name === "Top 3 & Bottom 3 Performers Collection target") {
      worksheet["!cols"] = [
        { wch: 25 },
        { wch: 25 },
        { wch: 15 },
      ];
    }

    // Create workbook and append
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    const csvOutput = XLSX.write(workbook, { bookType: "csv", type: "string" });
    const fileType = "text/csv;charset=utf-8;";
    const file = new Blob([csvOutput], { type: fileType });
    saveAs(file, `${name}.csv`);
  } catch (error) {
    console.error("Error generating Excel:", error);
  }
};


export const copyData = (value: string) => {
  navigator.clipboard.writeText(value).then(() => {
    toast.success(`Copied ${value}`)
  }).catch(error => {
    console.error('Error copying to clipboard:', error);
  });
}

export const convertFY = (fyString: string) => {
  if (!fyString?.startsWith("FYI") || fyString?.length !== 6) return "Invalid Format";

  const startYearShort = fyString.slice(2, 4); // "25"
  const startYear = 2000 + parseInt(startYearShort); // 2025
  const endYear = startYear + 1;

  return `${startYear}-${endYear}`;
}






// -------------------- Contact Data --------------------
export const staticContactData: StaticContactDataType = {
  isLoader: false,
  isdelLoader: false,
  ContactData: {
    contacts: [
      {
        salespersonName: "Bhavan",
        territory: "Srikakulam",
        manager: "Yugandhar Reddy",
        phone: "8523697412",
        email: "srigarudaroogings@gmail.com",
      },
      {
        salespersonName: "Aseem",
        territory: "Srikakulam",
        manager: "Ramprasad",
        phone: "8523697412",
        email: "capitalsteels@gmail.com",
      },
      {
        salespersonName: "Kiran",
        territory: "Kakinada",
        manager: "Yugandhar Reddy",
        phone: "8523697412",
        email: "srigarudaroogings@gmail.com",
      },
      {
        salespersonName: "Om Metals",
        territory: "Kakinada",
        manager: "Ramprasad",
        phone: "8523697412",
        email: "capitalsteels@gmail.com",
      }
    ]
  }
};

// -------------------- Grid Display Data --------------------
export const staticContactGridData: ContactGridRow[] = [
  {
    companyname: "Harihara Traders",
    personname: "Yugandhar Reddy",
    phone: "9985632475",
    email: "yugandharreddy00@gmail.com",
    type: "Engineers"
  },
  {
    companyname: "Sri Lakshmi Traders",
    personname: "Bhavan Reddy",
    phone: "9985632475",
    email: "bhavanreddy00@gmail.com",
    type: "Dealer"
  },
  {
    companyname: "Satyanarayana Stores",
    personname: "Aseem Chowdhary",
    phone: "9985632475",
    email: "aseemchowdhary00@gmail.com",
    type: "Fabricator"
  },
  {
    companyname: "Siva Balaji Steels",
    personname: "Kalyani Shaik",
    phone: "9985632475",
    email: "kalyanishailk@gmail.com",
    type: "Masons"
  },
];



export const monthlyCollectionData: MonthlyCollectionData[] = [
  {
    month: "June",
    targetQuantity: "100 Tons",
    collectionTarget: "100,000",
    collectedAmount: "50,000",
    dueAmount: "50,000"
  },
  {
    month: "July",
    targetQuantity: "70 Tons",
    collectionTarget: "100,000",
    collectedAmount: "60,0000",
    dueAmount: "40,000"
  },
  {
    month: "Octomber",
    targetQuantity: "50 Tons",
    collectionTarget: "100,000",
    collectedAmount: "40,0000",
    dueAmount: "60,000"
  },
  {
    month: "May",
    targetQuantity: "90 Tons",
    collectionTarget: "100,000",
    collectedAmount: "50,0000",
    dueAmount: "50,000"
  }
];


export const travelLogs: TravelLog[] = [
  {
    date: "29-04-2025",
    distanceTravelled: "50 KMs",
    workingHours: "7.5 hours",
    travelSummary: "View Map"
  },
  {
    date: "30-04-2025",
    distanceTravelled: "10 KMs",
    workingHours: "8.2 hours",
    travelSummary: "View Map"
  },
  {
    date: "01-05-2025",
    distanceTravelled: "15 KMs",
    workingHours: "9 hours",
    travelSummary: "View Map"
  },
  {
    date: "02-05-2025",
    distanceTravelled: "20 KMs",
    workingHours: "6 hours",
    travelSummary: "View Map"
  }
];



export const performanceData: SalesPerformance[] = [
  {
    rank: 1,
    employeeCode: "001",
    salespersonName: "Ravi",
    managerName: "Manikanta",
    targetQuantity: 200.00,
    collectionTarget: "25,255,300.00",
    achievedAmount: "2,522,00.00",
    balanceAmount: "1,740,150.00",
  },
  {
    rank: 2,
    employeeCode: "002",
    salespersonName: "Bhavan",
    managerName: "Raju",
    targetQuantity: 170.00,
    collectionTarget: "16,720,000.00",
    achievedAmount: "9,256,300.00",
    balanceAmount: "2,550,250.00",
  },
  {
    rank: 3,
    employeeCode: "003",
    salespersonName: "Aseem",
    managerName: "Pavan",
    targetQuantity: 120.00,
    collectionTarget: "12,255,300.00",
    achievedAmount: "20,500,200.00",
    balanceAmount: "12,560,500.00",
  },
  {
    rank: 4,
    employeeCode: "004",
    salespersonName: "Sai Kiran",
    managerName: "Deepak",
    targetQuantity: 90.00,
    collectionTarget: "2,610,000.00",
    achievedAmount: "1,894,789.00",
    balanceAmount: "1,210,200.00",
  },
]
