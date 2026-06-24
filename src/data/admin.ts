export type Enquiry = {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  vehicle: string;
  message: string;
  date: string;
  status: "New" | "Contacted" | "In Progress" | "Closed";
};

export type Agreement = {
  id: string;
  customerName: string;
  vehicle: string;
  cashPrice: number;
  deposit: number;
  monthlyPayment: number;
  termMonths: number;
  paymentsMade: number;
  startDate: string;
  status: "Active" | "Completed" | "Overdue";
};

export const mockEnquiries: Enquiry[] = [
  {
    id: "ENQ-001",
    customerName: "Tendai Moyo",
    phone: "+263 77 123 4567",
    email: "tendai.moyo@email.com",
    vehicle: "2022 Toyota RAV4 Excel",
    message: "Interested in hire purchase. What deposit do I need?",
    date: "2026-06-15",
    status: "New",
  },
  {
    id: "ENQ-002",
    customerName: "Rudo Chikwanda",
    phone: "+263 71 987 6543",
    email: "rudo.c@email.com",
    vehicle: "2022 Volkswagen Golf GTI",
    message: "Can I get a quote for 48 months with $3,000 deposit?",
    date: "2026-06-14",
    status: "Contacted",
  },
  {
    id: "ENQ-003",
    customerName: "Farai Ncube",
    phone: "+263 73 456 7890",
    email: "farai.n@email.com",
    vehicle: "2022 Tesla Model 3",
    message: "Looking for EV options on HP. Please call me.",
    date: "2026-06-13",
    status: "In Progress",
  },
  {
    id: "ENQ-004",
    customerName: "Chido Mutasa",
    phone: "+263 78 321 0987",
    email: "chido.m@email.com",
    vehicle: "2021 BMW 3 Series M Sport",
    message: "What is the minimum deposit required?",
    date: "2026-06-12",
    status: "New",
  },
  {
    id: "ENQ-005",
    customerName: "Munashe Dube",
    phone: "+263 71 654 3210",
    email: "munashe.d@email.com",
    vehicle: "2021 Ford Fiesta ST-Line",
    message: "First-time buyer. Need guidance on the process.",
    date: "2026-06-11",
    status: "Closed",
  },
];

export const mockAgreements: Agreement[] = [
  {
    id: "AGR-001",
    customerName: "Alex Morgan",
    vehicle: "2022 Volkswagen Golf GTI",
    cashPrice: 24995,
    deposit: 2500,
    monthlyPayment: 524,
    termMonths: 48,
    paymentsMade: 14,
    startDate: "2025-04-01",
    status: "Active",
  },
  {
    id: "AGR-002",
    customerName: "Sasha Banda",
    vehicle: "2021 Toyota RAV4 Excel",
    cashPrice: 28995,
    deposit: 3000,
    monthlyPayment: 613,
    termMonths: 48,
    paymentsMade: 22,
    startDate: "2024-08-01",
    status: "Active",
  },
  {
    id: "AGR-003",
    customerName: "Jordan Mwale",
    vehicle: "2021 Ford Fiesta ST-Line",
    cashPrice: 14995,
    deposit: 1500,
    monthlyPayment: 316,
    termMonths: 48,
    paymentsMade: 48,
    startDate: "2022-06-01",
    status: "Completed",
  },
  {
    id: "AGR-004",
    customerName: "Casey Nkosi",
    vehicle: "2020 Mercedes-Benz C-Class",
    cashPrice: 25995,
    deposit: 2600,
    monthlyPayment: 548,
    termMonths: 48,
    paymentsMade: 10,
    startDate: "2025-08-01",
    status: "Overdue",
  },
];

export const mockStock = [
  { id: "ford-fiesta-2021", status: "Available" },
  { id: "volkswagen-golf-2022", status: "Reserved" },
  { id: "toyota-rav4-2021", status: "Available" },
  { id: "bmw-3series-2020", status: "Available" },
  { id: "tesla-model3-2022", status: "Sold" },
  { id: "audi-a3-2021", status: "Available" },
  { id: "mercedes-cclass-2020", status: "Available" },
  { id: "nissan-qashqai-2022", status: "Available" },
  { id: "hyundai-i30-2021", status: "Reserved" },
  { id: "skoda-octavia-2021", status: "Available" },
  { id: "kia-sportage-2022", status: "Available" },
  { id: "vauxhall-corsa-2021", status: "Sold" },
];

// Mock credentials
export const MOCK_CREDENTIALS = {
  provider: { email: "admin@graleraauto.co.zw", password: "admin123" },
  customer: { email: "alex@example.com", password: "customer123" },
};
