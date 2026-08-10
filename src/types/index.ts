export interface LogisticsService {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  category: 'freight' | 'warehousing' | 'delivery' | 'supply-chain';
  keyFeatures: string[];
  benefits: string[];
  processSteps: string[];
  coverageAreas: string[];
  vehicleTypes: string[];
  deliveryTimelines: string;
  pricingStartingAt: string;
  faqs: { question: string; answer: string }[];
  image: string;
}

export type TrackingStatus = 'Booked' | 'Picked Up' | 'In Transit' | 'Out for Delivery' | 'Delivered' | 'Delayed';

export interface TrackingEvent {
  id: string;
  status: TrackingStatus;
  location: string;
  timestamp: string;
  description: string;
  isCompleted: boolean;
}

export interface Shipment {
  trackingNumber: string;
  senderName: string;
  receiverName: string;
  pickupLocation: string;
  currentLocation: string;
  destination: string;
  status: TrackingStatus;
  serviceType: string;
  packageWeight: string;
  packageDimensions: string;
  estimatedDeliveryDate: string;
  bookingDate: string;
  progressPercentage: number;
  events: TrackingEvent[];
  driverName?: string;
  driverPhone?: string;
  vehicleNumber?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'Mini Truck' | 'Delivery Van' | 'Container Truck' | 'Refrigerated Truck' | 'Heavy-Duty Truck' | 'Trailer' | 'Tanker' | 'Cargo Vehicle';
  loadCapacity: string;
  dimensions: string;
  suitableGoods: string[];
  availability: 'Available' | 'On Route' | 'Maintenance';
  image: string;
  description: string;
  features: string[];
}

export interface Warehouse {
  id: string;
  name: string;
  location: string;
  state: string;
  lat: number;
  lng: number;
  totalCapacitySqFt: string;
  availableStorageSqFt: string;
  storageType: string[];
  cctvMonitoring: boolean;
  temperatureControlled: boolean;
  image: string;
  features: string[];
}

export interface Industry {
  id: string;
  title: string;
  description: string;
  iconName: string;
  image: string;
  keySolutions: string[];
  complianceSpecs: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  serviceUsed: string;
  rating: number;
  feedback: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  publishedDate: string;
  readTime: string;
  shortDescription: string;
  content: string;
  image: string;
  tags: string[];
}

export interface QuoteFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  pickupLocation: string;
  deliveryLocation: string;
  shipmentType: string;
  goodsCategory: string;
  weightKg: number;
  transportMode: string;
  requiredDeliveryDate: string;
  message?: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface PriceCalculationInput {
  pickupLocation: string;
  deliveryLocation: string;
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  transportMode: 'road' | 'air' | 'sea' | 'rail' | 'express';
  deliverySpeed: 'standard' | 'express' | 'same-day';
}

export interface PriceCalculationResult {
  estimatedPriceUSD: number;
  estimatedDeliveryDays: string;
  distanceKm: number;
  volumetricWeightKg: number;
  chargeableWeightKg: number;
  breakdown: {
    baseRate: number;
    weightCharge: number;
    speedSurcharge: number;
    fuelSurcharge: number;
    taxAndFees: number;
  };
}

export interface PharmaProduct {
  id: string;
  name: string;
  category: 'Prescription' | 'OTC' | 'First Aid' | 'Vitamins & Wellness' | 'Medical Equipment' | 'Personal Care';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  shortDescription: string;
  fullDescription: string;
  dosageForm: string; // e.g. "Tablet", "Syrup", "Injection", "Kit"
  packSize: string; // e.g. "10 Strips / Box", "200ml Bottle"
  inStock: boolean;
  stockCount: number;
  requiresPrescription: boolean;
  manufacturer: string;
  usageInstructions?: string;
  warnings?: string;
}

export interface CartItem {
  product: PharmaProduct;
  quantity: number;
  selectedDosage?: string;
}

