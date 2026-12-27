export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
};

export type Service = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  imageUrl: string;
  featured: boolean;
  trending: boolean;
  bestseller: boolean;
};

export type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  beforeUrl?: string;
  afterUrl?: string;
  kind: "look" | "before_after";
};

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export type Booking = {
  id: string;
  reference: string;
  customerName: string;
  phone: string;
  email: string;
  serviceIds: string[];
  date: string;
  timeSlot: string;
  status: BookingStatus;
  specialRequests: string;
  totalPrice: number;
  offerCode?: string;
  discountAmount?: number;
  createdAt: string;
};

export type OrderItem = {
  serviceId: string;
  name: string;
  price: number;
  quantity: number;
};

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type PaymentType = "advance" | "full";

export type Order = {
  id: string;
  reference: string;
  customerName: string;
  phone: string;
  email: string;
  items: OrderItem[];
  total: number;
  payable: number;
  offerCode?: string;
  discountAmount?: number;
  paymentType: PaymentType;
  paymentStatus: PaymentStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: string;
};

export type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  approved: boolean;
  createdAt: string;
};

export type Offer = {
  id: string;
  title: string;
  description: string;
  code: string;
  discountPercent: number;
  active: boolean;
  validUntil: string;
};

export type Availability = {
  id: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotMinutes: number;
  isOpen: boolean;
};

export type BlockedSlot = {
  id: string;
  date: string;
  timeSlot?: string;
};

export type Settings = {
  studioName: string;
  tagline: string;
  about: string;
  artistName: string;
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
  address: string;
  hoursNote: string;
  advancePercent: number;
};

export type StoreData = {
  categories: Category[];
  services: Service[];
  portfolio: PortfolioItem[];
  bookings: Booking[];
  orders: Order[];
  reviews: Review[];
  offers: Offer[];
  availability: Availability[];
  blockedSlots: BlockedSlot[];
  settings: Settings;
};
