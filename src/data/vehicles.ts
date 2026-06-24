export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  bodyType: "Hatchback" | "SUV" | "Saloon" | "Estate" | "Van" | "Coupe";
  fuelType: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  mileage: number;
  image: string;
  featured?: boolean;
};

export const DEFAULT_HP_TERMS = {
  depositRate: 0.30,       // 30% for pre-owned (25% for new)
  apr: 45,                 // 45% pa (3.75% pm) — IFS Finance Charge
  termMonths: 36,          // max 36 months
  adminFeeRate: 0.05,      // 5% once-off administration & handling fee
  insuranceRatePA: 0.045,  // 4.5% pa comprehensive insurance (IIC)
  lifeCoverRatePA: 0.015,  // 1.5% pa life cover
  applicationFee: 100,     // $100 flat application fee
  maxHpAmount: 15000,      // max financed amount (USD)
};

export const vehicles: Vehicle[] = [
  {
    id: "toyota-corolla-2019",
    make: "Toyota",
    model: "Corolla 1.8 XLi",
    year: 2019,
    price: 12500,
    bodyType: "Saloon",
    fuelType: "Petrol",
    mileage: 48000,
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80",
    featured: true,
  },
  {
    id: "honda-fit-2020",
    make: "Honda",
    model: "Fit 1.3 Hybrid",
    year: 2020,
    price: 9800,
    bodyType: "Hatchback",
    fuelType: "Hybrid",
    mileage: 31000,
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80",
    featured: true,
  },
  {
    id: "toyota-hilux-2018",
    make: "Toyota",
    model: "Hilux 2.4 GD-6 SRX",
    year: 2018,
    price: 18500,
    bodyType: "Van",
    fuelType: "Diesel",
    mileage: 62000,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    featured: true,
  },
  {
    id: "nissan-note-2019",
    make: "Nissan",
    model: "Note 1.2 E-Power",
    year: 2019,
    price: 8900,
    bodyType: "Hatchback",
    fuelType: "Hybrid",
    mileage: 39500,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
    featured: true,
  },
  {
    id: "mazda-cx5-2018",
    make: "Mazda",
    model: "CX-5 2.0 Active",
    year: 2018,
    price: 15900,
    bodyType: "SUV",
    fuelType: "Petrol",
    mileage: 55000,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad5b?w=800&q=80",
    featured: true,
  },
  {
    id: "suzuki-swift-2020",
    make: "Suzuki",
    model: "Swift 1.2 GL",
    year: 2020,
    price: 7500,
    bodyType: "Hatchback",
    fuelType: "Petrol",
    mileage: 22000,
    image: "https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?w=800&q=80",
    featured: true,
  },
  {
    id: "toyota-rav4-2018",
    make: "Toyota",
    model: "RAV4 2.5 VX",
    year: 2018,
    price: 19500,
    bodyType: "SUV",
    fuelType: "Petrol",
    mileage: 71000,
    image: "https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=800&q=80",
  },
  {
    id: "volkswagen-polo-2019",
    make: "Volkswagen",
    model: "Polo 1.4 Comfortline",
    year: 2019,
    price: 10500,
    bodyType: "Hatchback",
    fuelType: "Petrol",
    mileage: 44000,
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
  },
  {
    id: "toyota-vitz-2019",
    make: "Toyota",
    model: "Vitz 1.0 F",
    year: 2019,
    price: 7200,
    bodyType: "Hatchback",
    fuelType: "Petrol",
    mileage: 28500,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  },
  {
    id: "isuzu-dmax-2018",
    make: "Isuzu",
    model: "D-Max 2.5 LS",
    year: 2018,
    price: 17800,
    bodyType: "Van",
    fuelType: "Diesel",
    mileage: 83000,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
  },
  {
    id: "hyundai-i10-2020",
    make: "Hyundai",
    model: "i10 1.1 Motion",
    year: 2020,
    price: 6800,
    bodyType: "Hatchback",
    fuelType: "Petrol",
    mileage: 18000,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
  },
  {
    id: "ford-ranger-2018",
    make: "Ford",
    model: "Ranger 2.2 XLS",
    year: 2018,
    price: 16500,
    bodyType: "Van",
    fuelType: "Diesel",
    mileage: 77000,
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
  },
];

export const carMakes = [
  "Toyota",
  "Honda",
  "Nissan",
  "Mazda",
  "Suzuki",
  "Volkswagen",
  "Hyundai",
  "Isuzu",
  "Ford",
];
