export interface RowData {
  phone2: any;
  landline: any;
  user: any;
  userId: string;
  salesperson: any;
  companyName: string;
  contactType: string;
  description: string;
  email: string;
  personName: string;
  phone: string;
  address: string;
  contactImage: any;
  displayPicture: any;
  gstNumber: string
}
export interface RelatedContactsRowData {
  name: string;
  phone: string;
  email: string;
  designation: string;
}
export const RelatedContactsView = {
  name: "",
  phone: "",
  email: "",
  designation: "",
};
export interface ContactData {
  company_name: string;
  phone_number: string;
  contact_type: string;
  email: string;
  tax_id: string;
  address: string;
  description: string;
  person_name: string;
  salesperson: any;
  userId: string;
}
export const ContactDataView = {
  companyName: "",
  contactType: "",
  description: "",
  email: "",
  personName: "",
  phone: "",
  address: "",
  salesperson: "",
  userId: "",
  user: "",
  phone2: "",
  landline: "",
  contactImage: "",
  displayPicture: '',
  gstNumber: ''
};
export interface RowDataStatus {
  landline: Boolean;
  phone2: Boolean;
  userId: any;
  companyName: Boolean;
  contactType: Boolean;
  description: Boolean;
  email: Boolean;
  personName: Boolean;
  phone: Boolean;
  address: Boolean;
  salesperson: Boolean;
  gstNumber: Boolean;
}

export const RowDataView = {
  companyName: true,
  contactType: true,
  description: true,
  email: true,
  personName: true,
  phone: true,
  address: true,
  salesperson: true,
  userId: true,
  landline: true,
  phone2: true,
  gstNumber: true
};

export interface AccordionItemProps {
  data: Array<[]>;
  content: string;
  linkText?: string;
  links?: { url: string; text: string }[];
}

export interface ActivityAccordionTaskData {
  id: number;
  title: string;
  data?: {
    new_task?: {
      title: string;
      description: string;
    };
    new_meeting?: {
      title: string;
      description: string;
    };
    email?: {
      title: string;
      description: string;
    };
  }[];
}
export type ActivityAccordionType = {
  id: number;
  title: string;
  data?: {
    new_task?: {
      title: string;
      description: string;
    };
    new_meeting?: {
      title: string;
      description: string;
    };
    email?: {
      title: string;
      description: string;
    };
  }[];
};

interface Task {
  title: string;
  description: string;
}
[];

export type DataItem = {
  [key: string]: Task;
};

export interface PriorityItem {
  lable: string;
  value: string;
}
export interface HostItem {
  lable: string;
  value: string;
}

export interface TaskRowData {
  subject: string;
  dueDate: string;
  priority: string;
  owner: string;
}
export const TaskType = {
  subject: "",
  dueDate: "",
  priority: "",
  owner: "",
  salesperson: "", // Assuming these are part of TaskRowData
  email: "",
  phoneNumber: "",
};
export interface AttendanceRowData {
  userId: string;
  clockIn: string;
  clockOut: string;
  workingHours: string;
}

export interface ProfileRowData {
  profilePicture: any,
  userId: string,
}
export const ProfileData = {
  profilePicture: "",
  userId: "",
}
export interface TaskRowData {
  salesperson: string;
  email: string;
  phoneNumber: string;
}

export type ErrorObject = {
  [key: string]: string; // Define a string index signature
};

export interface NewTaskRowData {
  userId: string;
  priority: string;
  dueDate: string;
  subject: string;
}
export const NewTaskView = {
  userId: "",
  priority: "",
  dueDate: "",
  subject: "",
};
export interface EmailRowData {
  to: string;
  bcc: string;
  from: string;
  subject: string;
  html: string;
}
export const EmailView = {
  to: "",
  bcc: "",
  from: "",
  html: "",
  subject: "",
};
export interface MeetingRowData {
  hostId: string;
  participants: string;
  meetingName: string;
  location: string;
  startTime: string;
  endTime: string;
}
export const MeetingView = {
  hostId: "",
  participants: "",
  meetingName: "",
  location: "",
  startTime: "",
  endTime: "",
};
export interface TrackingRowData {
  latitude: string;
  longitude: string;
  address: string;
  id: string;
}

export interface TaskData {
  title: string;
  titleType: string;
  recipients: any;
  description: string;
}
export const TaskView = {
  title: "",
  titleType: "",
  recipients: [],
  description: "",
};
export interface CommunicationData {
  title: string;
  titleType: string;
  recipients: any;
  description: string;
}
export const CommunicationView = {
  title: "",
  titleType: "",
  recipients: [],
  description: "",
};

export interface PassRowData {
  currentPass: string;
  newPass: string;
  conformPass: string;
}

export const passDataView = {
  currentPass: "",
  newPass: "",
  conformPass: "",
};