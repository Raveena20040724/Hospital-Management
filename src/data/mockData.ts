import {
  LogisticsService,
  Shipment,
  Vehicle,
  Warehouse,
  Industry,
  Testimonial,
  BlogPost,
  PharmaProduct
} from '../types';

export const COMPANY_STATS = [
  { label: 'Years of Experience', value: 15, suffix: '+' },
  { label: 'Successful Deliveries', value: 50000, suffix: '+' },
  { label: 'Business Clients', value: 1200, suffix: '+' },
  { label: 'Transport Vehicles', value: 500, suffix: '+' },
  { label: 'Warehouse Locations', value: 25, suffix: '+' },
  { label: 'On-Time Delivery Rate', value: 98, suffix: '%' }
];

export const MOCK_SHIPMENTS: Record<string, Shipment> = {
  'SR-884920': {
    trackingNumber: 'SR-884920',
    senderName: 'Apex Electronics Corp',
    receiverName: 'Global Retail Hub',
    pickupLocation: 'Chicago Logistics Hub, IL',
    currentLocation: 'Transit Distribution Center, Ohio',
    destination: 'New York Logistics Yard, NY',
    status: 'In Transit',
    serviceType: 'Express Air & Road Freight',
    packageWeight: '450 kg',
    packageDimensions: '120 x 80 x 150 cm',
    estimatedDeliveryDate: 'Tomorrow, 2:00 PM',
    bookingDate: 'Aug 4, 2026',
    progressPercentage: 65,
    driverName: 'Robert Vance',
    driverPhone: '+1 (555) 382-9910',
    vehicleNumber: 'TRK-9042-EX',
    events: [
      { id: '1', status: 'Booked', location: 'Chicago Logistics Hub, IL', timestamp: 'Aug 4, 08:30 AM', description: 'Shipment manifest created and dispatch approved', isCompleted: true },
      { id: '2', status: 'Picked Up', location: 'Chicago Distribution Dock 4', timestamp: 'Aug 4, 01:15 PM', description: 'Cargo picked up and loaded into Express Container', isCompleted: true },
      { id: '3', status: 'In Transit', location: 'Transit Distribution Center, Ohio', timestamp: 'Aug 5, 06:45 AM', description: 'In transit via I-80 East bound heavy convoy', isCompleted: true },
      { id: '4', status: 'Out for Delivery', location: 'New York Depot', timestamp: 'Pending', description: 'Out for final delivery to destination dock', isCompleted: false },
      { id: '5', status: 'Delivered', location: 'New York Logistics Yard, NY', timestamp: 'Pending', description: 'Delivery confirmation and digital signature signature', isCompleted: false }
    ]
  },
  'SR-993012': {
    trackingNumber: 'SR-993012',
    senderName: 'BioHealth Pharma USA',
    receiverName: 'Metro Central Hospital',
    pickupLocation: 'Boston Biotech Zone, MA',
    currentLocation: 'Philadelphia Cold-Storage Hub, PA',
    destination: 'Atlanta Medical Park, GA',
    status: 'Out for Delivery',
    serviceType: 'Cold Chain Logistics (Refrigerated)',
    packageWeight: '180 kg',
    packageDimensions: '90 x 90 x 110 cm',
    estimatedDeliveryDate: 'Today, 5:30 PM',
    bookingDate: 'Aug 3, 2026',
    progressPercentage: 88,
    driverName: 'Marcus Miller',
    driverPhone: '+1 (555) 771-4402',
    vehicleNumber: 'COLD-7721-RX',
    events: [
      { id: '1', status: 'Booked', location: 'Boston Biotech Zone, MA', timestamp: 'Aug 3, 10:00 AM', description: 'Temperature-monitored shipment booked (2°C - 8°C range)', isCompleted: true },
      { id: '2', status: 'Picked Up', location: 'Boston Cold Dock', timestamp: 'Aug 3, 02:30 PM', description: 'Loaded into thermo-controlled unit', isCompleted: true },
      { id: '3', status: 'In Transit', location: 'Philadelphia Hub, PA', timestamp: 'Aug 4, 11:00 AM', description: 'Midway temperature log verified: 4.2°C nominal', isCompleted: true },
      { id: '4', status: 'Out for Delivery', location: 'Atlanta Metro Highway', timestamp: 'Aug 6, 08:15 AM', description: 'Vehicle dispatched for final hospital delivery', isCompleted: true },
      { id: '5', status: 'Delivered', location: 'Atlanta Medical Park, GA', timestamp: 'Pending', description: 'Awaiting recipient sign-off', isCompleted: false }
    ]
  },
  'SR-104928': {
    trackingNumber: 'SR-104928',
    senderName: 'Nordic Auto Components',
    receiverName: 'Midwest Assembly Plant',
    pickupLocation: 'Detroit Freight Yards, MI',
    currentLocation: 'Midwest Assembly Plant, IN',
    destination: 'Midwest Assembly Plant, IN',
    status: 'Delivered',
    serviceType: 'Heavy-Duty Freight & Just-In-Time',
    packageWeight: '3,400 kg',
    packageDimensions: '400 x 220 x 200 cm',
    estimatedDeliveryDate: 'Delivered Aug 5',
    bookingDate: 'Aug 2, 2026',
    progressPercentage: 100,
    driverName: 'David Sterling',
    driverPhone: '+1 (555) 902-1134',
    vehicleNumber: 'HVY-1088-FL',
    events: [
      { id: '1', status: 'Booked', location: 'Detroit Freight Yards, MI', timestamp: 'Aug 2, 09:00 AM', description: 'Bulk automotive shipment scheduled', isCompleted: true },
      { id: '2', status: 'Picked Up', location: 'Detroit Cargo Terminal 2', timestamp: 'Aug 2, 03:00 PM', description: 'Trailer hooked and weight checked', isCompleted: true },
      { id: '3', status: 'In Transit', location: 'Fort Wayne Highway, IN', timestamp: 'Aug 4, 07:00 AM', description: 'Interstate highway transit complete', isCompleted: true },
      { id: '4', status: 'Out for Delivery', location: 'Indianapolis Freight Ring', timestamp: 'Aug 5, 08:00 AM', description: 'Arrived at destination unloading dock', isCompleted: true },
      { id: '5', status: 'Delivered', location: 'Midwest Assembly Plant, IN', timestamp: 'Aug 5, 11:45 AM', description: 'Signed and unloaded by Plant Warehouse Manager', isCompleted: true }
    ]
  },
  'SR-552910': {
    trackingNumber: 'SR-552910',
    senderName: 'Vanguard Agri Goods',
    receiverName: 'Pacific Supermarkets',
    pickupLocation: 'Sacramento Valley Warehouse, CA',
    currentLocation: 'Sacramento Valley Warehouse, CA',
    destination: 'Seattle Seaport Logistics, WA',
    status: 'Booked',
    serviceType: 'Rail & Road Distribution',
    packageWeight: '1,200 kg',
    packageDimensions: '200 x 150 x 160 cm',
    estimatedDeliveryDate: 'Aug 9, 2026',
    bookingDate: 'Aug 6, 2026',
    progressPercentage: 15,
    driverName: 'Unassigned (Processing)',
    driverPhone: 'N/A',
    vehicleNumber: 'RAIL-BAY-12',
    events: [
      { id: '1', status: 'Booked', location: 'Sacramento Valley Warehouse, CA', timestamp: 'Aug 6, 09:30 AM', description: 'Order confirmed and pick-up list generated', isCompleted: true },
      { id: '2', status: 'Picked Up', location: 'Sacramento Yard', timestamp: 'Scheduled Today 4 PM', description: 'Awaiting vehicle arrival at loading dock', isCompleted: false },
      { id: '3', status: 'In Transit', location: 'I-5 North Route', timestamp: 'Pending', description: 'Transit planned', isCompleted: false },
      { id: '4', status: 'Out for Delivery', location: 'Seattle Terminal', timestamp: 'Pending', description: 'Final stretch arrival', isCompleted: false },
      { id: '5', status: 'Delivered', location: 'Seattle Seaport Logistics, WA', timestamp: 'Pending', description: 'Customer sign-off pending', isCompleted: false }
    ]
  }
};

export const LOGISTICS_SERVICES: LogisticsService[] = [
  {
    id: 'road-transportation',
    title: 'Road Transportation',
    shortDescription: 'Flexible door-to-door full truckload (FTL) and less-than-truckload (LTL) road freight across North America & regional routes.',
    fullDescription: 'Our road transportation fleet covers nationwide routes with precision timing, GPS-enabled container monitoring, and safety-certified drivers. From single pallet shipments to massive heavy-lift machinery, we ensure high efficiency and zero-loss road transit.',
    iconName: 'Truck',
    category: 'freight',
    keyFeatures: ['Full Truckload (FTL) & LTL', 'Door-to-door delivery', 'GPS tracking on every unit', 'Dedicated trailer booking'],
    benefits: ['Cost-efficient regional routes', 'Flexible pickup schedules', 'Dedicated load assignment', 'Comprehensive cargo coverage'],
    processSteps: ['Shipment Request & Quote', 'Container Loading & Tie-down', 'Highway Route Optimization', 'On-time Destination Unloading'],
    coverageAreas: ['USA Nationwide', 'Canada Corridor', 'Mexico Cross-Border', 'State-to-State Highways'],
    vehicleTypes: ['Mini Trucks', 'Delivery Vans', 'Container Trucks', 'Trailers'],
    deliveryTimelines: '1 - 4 Business Days depending on distance',
    pricingStartingAt: '$1.85 / Mile',
    faqs: [
      { question: 'What is the difference between FTL and LTL?', answer: 'FTL (Full Truckload) reserves the entire trailer for your cargo alone. LTL (Less-Than-Truckload) shares trailer space with other shipments, reducing cost for smaller loads.' },
      { question: 'Do you offer cross-border road transit?', answer: 'Yes, we operate fully compliant cross-border routes into Canada and Mexico with customs clearance assistance.' }
    ],
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'air-freight',
    title: 'Air Freight',
    shortDescription: 'High-speed global air transport for time-sensitive, high-value, and urgent cargo.',
    fullDescription: 'When timing is critical, SwiftRoute Air Freight provides express cargo space aboard commercial and chartered aircraft. Gain priority airport clearance, real-time status updates, and expedited customs processing worldwide.',
    iconName: 'Plane',
    category: 'freight',
    keyFeatures: ['Next-Flight-Out priority', 'Charter cargo aircraft', 'Airport-to-Airport & Door-to-Door', 'Temperature & shock monitoring'],
    benefits: ['Fastest international shipping', 'Maximum security for high-value goods', 'Predictable delivery windows', 'Global customs compliance'],
    processSteps: ['Express Cargo Booking', 'Airport Security Scan', 'Flight Transit', 'Expedited Customs Clearance & Delivery'],
    coverageAreas: ['180+ Countries', 'Major International Hubs', 'Domestic Express Sky Routes'],
    vehicleTypes: ['Cargo Planes', 'Air Charter Carriers', 'Airport Pickup Vans'],
    deliveryTimelines: '24 - 48 Hours International Express',
    pricingStartingAt: '$4.50 / kg',
    faqs: [
      { question: 'Are hazardous materials accepted via air freight?', answer: 'We handle select IATA-compliant dangerous goods with proper documentation and safety packaging.' },
      { question: 'How is volumetric weight calculated for air cargo?', answer: 'Air freight uses standard IATA volumetric formula: (Length x Width x Height in cm) / 6000.' }
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'sea-freight',
    title: 'Sea Freight',
    shortDescription: 'Economical ocean transport for bulk commodities, standard containers (FCL/LCL), and heavy ocean cargo.',
    fullDescription: 'Connect major global ports with our robust ocean freight infrastructure. We partner with top maritime carriers to offer competitive rates on Full Container Load (FCL), Less Than Container Load (LCL), and Specialized Breakbulk shipments.',
    iconName: 'Ship',
    category: 'freight',
    keyFeatures: ['FCL (20ft, 40ft, High-Cube)', 'LCL Consolidation services', 'Port-to-Port & Door-to-Door', 'Customs brokerage'],
    benefits: ['Lowest cost per volume for long distance', 'Handles massive industrial machinery', 'Eco-friendly ocean routes'],
    processSteps: ['Port Container Stuffing', 'Vessel Departure & Bill of Lading', 'Ocean Transit Monitoring', 'Port Clearance & Inland Drayage'],
    coverageAreas: ['Asia-Pacific', 'Europe & Mediterranean', 'Americas Ocean Trade Lanes', 'Middle East & Africa'],
    vehicleTypes: ['Container Ocean Liners', 'Port Drayage Trucks', 'Breakbulk Vessels'],
    deliveryTimelines: '12 - 30 Days depending on sea lane',
    pricingStartingAt: '$1,200 / 20ft Container',
    faqs: [
      { question: 'What documents are required for sea freight?', answer: 'Common documents include Commercial Invoice, Packing List, Bill of Lading, Certificate of Origin, and Customs Declarations.' }
    ],
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'rail-freight',
    title: 'Rail Freight',
    shortDescription: 'Sustainable, high-capacity intermodal rail freight connecting major industrial hubs.',
    fullDescription: 'Combine rail efficiency with road flexibility. Intermodal rail transportation delivers exceptional fuel economy for long-distance inland shipping with lower carbon footprints.',
    iconName: 'Train',
    category: 'freight',
    keyFeatures: ['Intermodal double-stack containers', 'Bulk raw material hoppers', 'Scheduled rail departures', 'Seamless truck-to-rail transfer'],
    benefits: ['Lower emissions', 'Highly cost-effective for heavy loads', 'Immune to highway traffic delays'],
    processSteps: ['Initial Truck Pickup', 'Rail Terminal Loading', 'Long-Distance Rail Corridor', 'Final Delivery Drayage'],
    coverageAreas: ['North American Rail Networks', 'Eurasian Rail Landbridge', 'Transcontinental Corridors'],
    vehicleTypes: ['Boxcars', 'Flatcars', 'Intermodal Containers'],
    deliveryTimelines: '3 - 7 Business Days',
    pricingStartingAt: '$1.20 / Mile',
    faqs: [
      { question: 'Is rail transport faster than truck?', answer: 'For distances over 1,000 miles, rail is highly competitive and offers uninterrupted continuous transit.' }
    ],
    image: 'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'express-delivery',
    title: 'Express Delivery',
    shortDescription: 'Same-day and next-day emergency freight for critical deadlines and high-priority orders.',
    fullDescription: 'When every minute counts, SwiftRoute Express dispatches dedicated couriers and priority sprinters to guarantee rapid turnaround times for urgent parcels and emergency business cargo.',
    iconName: 'Zap',
    category: 'delivery',
    keyFeatures: ['Same-Day Metropolitan Dispatch', 'Dedicated Direct-Drive Couriers', '24/7 Live Monitoring', 'Proof of Delivery Signature'],
    benefits: ['Guaranteed arrival timestamps', 'Zero intermediate stops', 'Direct hotline support'],
    processSteps: ['Immediate Courier Pickup', 'Direct Point-to-Point Drive', 'Real-time Telemetry Updates', 'Instant Recipient Hand-off'],
    coverageAreas: ['Major Metro Areas', 'Suburban Economic Zones', 'Regional Express Loops'],
    vehicleTypes: ['Express Vans', 'Sprint Trucks', 'Rapid Cargo Vehicles'],
    deliveryTimelines: 'Same Day (2 - 6 Hours) or Next Morning',
    pricingStartingAt: '$45.00 Flat Rate Base',
    faqs: [
      { question: 'How quickly can a driver arrive after booking?', answer: 'Within metropolitan areas, our dispatch team arrives at pickup docks within 45 to 60 minutes.' }
    ],
    image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'last-mile-delivery',
    title: 'Last-Mile Delivery',
    shortDescription: 'Precision final-leg delivery directly to residential addresses, retail stores, and end-consumers.',
    fullDescription: 'Enhance your customer satisfaction with modern last-mile solutions featuring SMS arrival notifications, photo proof of delivery, interactive recipient re-scheduling, and white-glove assembly services.',
    iconName: 'MapPin',
    category: 'delivery',
    keyFeatures: ['Recipient SMS & WhatsApp Alerts', 'Photo Proof of Delivery (pPOD)', 'White-Glove In-Home Assembly', 'Flexible Return Logistics'],
    benefits: ['Higher customer retention', 'Reduced failed delivery attempts', 'Transparent end-to-end visibility'],
    processSteps: ['Hub Sorting', 'Driver Route Optimization', 'Recipient Pre-Arrival Alert', 'Final Hand-off & Signature'],
    coverageAreas: ['Urban & Suburban Neighborhoods', 'Retail Chains', 'Residential Complexes'],
    vehicleTypes: ['Electric Delivery Vans', 'Small Cargo Vans', 'Courier Vehicles'],
    deliveryTimelines: 'Same Day to Next Day Window',
    pricingStartingAt: '$6.50 / Package',
    faqs: [
      { question: 'Can customers schedule specific delivery time slots?', answer: 'Yes! Recipients receive a link to choose morning, afternoon, or evening 2-hour delivery windows.' }
    ],
    image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'warehousing',
    title: 'Warehousing & Storage',
    shortDescription: 'State-of-the-art climate-controlled storage, cross-docking, and inventory management facilities.',
    fullDescription: 'Our secure warehousing facilities offer 24/7 CCTV surveillance, automated rack storage, cross-docking capabilities, and real-time inventory management powered by modern WMS software.',
    iconName: 'Building2',
    category: 'warehousing',
    keyFeatures: ['24/7 CCTV & Security Guards', 'Cross-Docking Yards', 'Automated High-Bay Racking', 'WMS System Integration'],
    benefits: ['Scalable storage space', 'Reduced holding costs', 'Zero inventory discrepancy guarantees'],
    processSteps: ['Inbound Dock Inspection', 'Barcode Scanning & Putaway', 'System Stock Update', 'Outbound Order Pick & Pack'],
    coverageAreas: ['25+ Strategic Hub Locations nationwide'],
    vehicleTypes: ['Forklifts', 'Reach Trucks', 'Automated Guided Vehicles (AGV)'],
    deliveryTimelines: 'Instant Retrieval & Same-Day Dispatch',
    pricingStartingAt: '$18.00 / Pallet / Month',
    faqs: [
      { question: 'Can I access live inventory counts online?', answer: 'Yes, our customer portal gives 24/7 real-time visibility into stock levels, SKU movements, and batch numbers.' }
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'distribution',
    title: 'Distribution Services',
    shortDescription: 'Streamlined regional and national product distribution network tailored for B2B and B2C channels.',
    fullDescription: 'Engineered for smooth supply chains, our distribution services handle high-volume order picking, custom kitting, packaging, and scheduled replenishment to retail stores and regional fulfillment centers.',
    iconName: 'Boxes',
    category: 'warehousing',
    keyFeatures: ['Pick & Pack Operations', 'Custom Kitting & Labeling', 'B2B Wholesale Replenishment', 'Reverse Logistics Management'],
    benefits: ['Faster product turnover', 'Lower shipping error rates', 'Customized branding packaging'],
    processSteps: ['EDI Order Ingestion', 'Precision Pick & Pack', 'Quality Verification', 'Carrier Dispatch'],
    coverageAreas: ['National Retail Corridors', 'E-Commerce Fulfillment Hubs'],
    vehicleTypes: ['Distribution Vans', 'Medium Trucks', 'LTL Freighters'],
    deliveryTimelines: 'Daily Scheduled Shipments',
    pricingStartingAt: '$2.50 / Pick Unit',
    faqs: [
      { question: 'Do you offer custom branding or kitting?', answer: 'Yes, we provide custom box assembly, branded tape, promotional inserts, and specialized product bundling.' }
    ],
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'supply-chain-management',
    title: 'Supply Chain Management',
    shortDescription: 'End-to-end supply chain optimization, demand forecasting, route planning, and vendor logistics.',
    fullDescription: 'Transform your logistics into a competitive advantage. Our supply chain consultants leverage predictive analytics and AI-driven route optimization to eliminate bottlenecks, reduce landed costs, and enhance supply resilience.',
    iconName: 'Network',
    category: 'supply-chain',
    keyFeatures: ['4PL & 3PL Managed Services', 'Demand Forecasting Analytics', 'Supplier Quality Control', 'Freight Spend Auditing'],
    benefits: ['15-30% reduction in total logistics spend', 'Agile response to market disruptions', 'Complete supply chain transparency'],
    processSteps: ['Logistics Audit', 'Custom Strategy Design', 'Software & API Integration', 'Continuous Operations Tuning'],
    coverageAreas: ['Global Supply Networks'],
    vehicleTypes: ['All Integrated Modes'],
    deliveryTimelines: 'Continuous Managed Service',
    pricingStartingAt: 'Custom Enterprise retainer',
    faqs: [
      { question: 'Can SwiftRoute integrate with our ERP (SAP/Oracle)?', answer: 'Yes! We provide ready REST APIs and custom middleware connectors for major ERP and ecommerce systems.' }
    ],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'cold-chain-logistics',
    title: 'Cold Chain Logistics',
    shortDescription: 'Temperature-sensitive transportation and refrigerated storage for pharmaceuticals, fresh produce, and dairy.',
    fullDescription: 'Maintain exact temperature compliance throughout transit. Our refrigerated trucks and cold storage vaults feature multi-zone temperature monitoring (-20°C to +15°C) with automated alert systems.',
    iconName: 'Thermometer',
    category: 'freight',
    keyFeatures: ['Multi-Zone Temp Control (-20°C to +15°C)', 'Real-Time IoT Temperature Logging', 'Backup Power Generators', 'HACCP & GDP Certified'],
    benefits: ['Zero spoilage guarantees', 'Full regulatory compliance', 'Continuous telemetry data logs'],
    processSteps: ['Pre-Cooling Cargo Bays', 'Cold Dock Loading', 'Monitored Refrigerator Transit', 'Verified Cold Recipient Unloading'],
    coverageAreas: ['Nationwide Cold Corridors', 'Biotech Parks', 'Agricultural Valleys'],
    vehicleTypes: ['Refrigerated Trucks (Reefers)', 'Cold Vans', 'Iso-Thermal Containers'],
    deliveryTimelines: 'Strict Express Windows',
    pricingStartingAt: '$2.40 / Mile',
    faqs: [
      { question: 'What happens if a temperature deviation occurs?', answer: 'Our IoT sensors trigger immediate driver alerts and automated backup cooling systems while notifying dispatch 24/7.' }
    ],
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'ecommerce-logistics',
    title: 'E-Commerce Logistics',
    shortDescription: 'High-speed order fulfillment, store integration (Shopify, WooCommerce, Amazon), and return processing.',
    fullDescription: 'Power your online store with automated order fulfillment. We sync directly with your sales channels, store inventory close to your customers, and provide instant tracking updates.',
    iconName: 'ShoppingCart',
    category: 'delivery',
    keyFeatures: ['Direct Shopify & Amazon API Sync', 'Same-Day Picking & Packing', 'Automated Returns Portal', 'Custom Packaging Options'],
    benefits: ['Fast 2-day delivery standard', 'Reduced cart abandonment', 'Easy hassle-free customer returns'],
    processSteps: ['Automated Order Receipt', 'Robotic Pick & Pack', 'Carrier Auto-Selection', 'Tracking Link Sent to Buyer'],
    coverageAreas: ['National E-Commerce Zones'],
    vehicleTypes: ['Express Vans', 'Courier Trucks'],
    deliveryTimelines: '1 - 3 Days Nationwide',
    pricingStartingAt: '$4.20 / Fulfillment Order',
    faqs: [
      { question: 'Do you integrate with Shopify and WooCommerce?', answer: 'Yes, our 1-click app integration connects your storefront in under 5 minutes.' }
    ],
    image: 'https://images.unsplash.com/photo-1556742049-0a67daf40955?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'international-shipping',
    title: 'International Shipping',
    shortDescription: 'Global cross-border freight forwarding, customs clearance, duty assessment, and international documentation.',
    fullDescription: 'Expand your global reach effortlessly. Our international shipping experts manage customs documentation, tariff codes, duty payments, and intermodal transfers across 180+ countries.',
    iconName: 'Globe',
    category: 'supply-chain',
    keyFeatures: ['Customs Clearance & Duty Advice', 'Air & Ocean Freight Forwarding', 'Carnet & Import/Export Permits', 'Cargo Insurance Coverage'],
    benefits: ['Zero customs clearance delays', 'Transparent tariff calculations', 'Worldwide agent network'],
    processSteps: ['Export Documentation Verification', 'International Transit', 'Customs Entry & Duty Payment', 'Final Destination Delivery'],
    coverageAreas: ['180+ Countries Worldwide'],
    vehicleTypes: ['Ocean Liners', 'Cargo Aircraft', 'Intermodal Drayage'],
    deliveryTimelines: '2 - 14 Days depending on mode',
    pricingStartingAt: 'Custom Route Quotation',
    faqs: [
      { question: 'Do you handle customs brokerage fees?', answer: 'Yes, our in-house licensed customs brokers manage all filings, duties, and local port taxes.' }
    ],
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200'
  }
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'mini-truck',
    name: 'Swift mini Cargo',
    type: 'Mini Truck',
    loadCapacity: '1.5 Tons (1,500 kg)',
    dimensions: '3.2m x 1.6m x 1.7m',
    suitableGoods: ['Small Pallets', 'Retail Packages', 'Furniture', 'Local Delivery'],
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1559297434-fae8a1916a79?auto=format&fit=crop&q=80&w=800',
    description: 'Compact mini truck ideal for agile city street deliveries and light commercial loads.',
    features: ['High city fuel efficiency', 'Easy alley maneuvering', 'Hydraulic tail-lift option']
  },
  {
    id: 'delivery-van',
    name: 'Metro Sprinter Van',
    type: 'Delivery Van',
    loadCapacity: '2.5 Tons (2,500 kg)',
    dimensions: '4.5m x 1.8m x 1.9m',
    suitableGoods: ['E-Commerce Parcels', 'Pharmaceuticals', 'Electronics', 'Clothing Boxes'],
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800',
    description: 'Enclosed weather-proof delivery van designed for high-density metropolitan distribution.',
    features: ['Enclosed secure cargo hold', 'Side sliding door access', 'GPS tracking unit']
  },
  {
    id: 'container-truck',
    name: 'Interstate Freightliner Container',
    type: 'Container Truck',
    loadCapacity: '16 Tons (16,000 kg)',
    dimensions: '9.6m x 2.4m x 2.6m',
    suitableGoods: ['FMCG Products', 'Industrial Equipment', 'Packed Pallets', 'Raw Materials'],
    availability: 'On Route',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800',
    description: 'Heavy-duty container truck built for interstate highway freight transport with high volume efficiency.',
    features: ['Air-ride suspension', 'Heavy load tie-down points', 'Real-time telemetry']
  },
  {
    id: 'refrigerated-truck',
    name: 'FrostShield Reefer Truck',
    type: 'Refrigerated Truck',
    loadCapacity: '10 Tons (10,000 kg)',
    dimensions: '7.5m x 2.3m x 2.4m',
    suitableGoods: ['Vaccines & Pharma', 'Fresh Produce', 'Dairy & Meat', 'Frozen Goods'],
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    description: 'Thermo-controlled refrigerated truck equipped with digital temperature monitoring and dual cooling units.',
    features: ['-20°C to +15°C range', 'Automated temp alert sensors', 'Backup diesel generator']
  },
  {
    id: 'heavy-duty-truck',
    name: 'Titan Heavy Hauler',
    type: 'Heavy-Duty Truck',
    loadCapacity: '28 Tons (28,000 kg)',
    dimensions: '12m x 2.5m x 2.8m',
    suitableGoods: ['Heavy Construction Steel', 'Machinery', 'Building Materials', 'Coils'],
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800',
    description: 'Ultra-powerful heavy-duty truck designed for high-tonnage industrial transport and construction logistics.',
    features: ['Heavy axle load rating', 'Reinforced chassis', 'Escort vehicle compatibility']
  },
  {
    id: 'flatbed-trailer',
    name: 'Apex Flatbed Trailer',
    type: 'Trailer',
    loadCapacity: '35 Tons (35,000 kg)',
    dimensions: '13.6m x 2.5m x 1.5m',
    suitableGoods: ['Oversized Equipment', 'Pipes & Beams', 'Containers', 'Timber'],
    availability: 'On Route',
    image: 'https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&q=80&w=800',
    description: 'Open flatbed trailer offering unobstructed loading access for crane operations and extra-long goods.',
    features: ['360° loading flexibility', 'Heavy tie-down winches', 'Extendable deck option']
  },
  {
    id: 'liquid-tanker',
    name: 'HydroMax Chemical Tanker',
    type: 'Tanker',
    loadCapacity: '25,000 Liters',
    dimensions: '10.5m x 2.4m x 3.1m',
    suitableGoods: ['Liquid Chemicals', 'Edible Oils', 'Fuel', 'Industrial Liquids'],
    availability: 'Maintenance',
    image: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=800',
    description: 'Stainless steel multi-compartment tanker for safe liquid bulk transport under strict safety protocols.',
    features: ['Stainless steel SS316 grade', 'Pneumatic discharge pumps', 'Hazmat emergency valves']
  },
  {
    id: 'cargo-vehicle',
    name: 'Urban Cargo Express',
    type: 'Cargo Vehicle',
    loadCapacity: '5 Tons (5,000 kg)',
    dimensions: '6.0m x 2.2m x 2.2m',
    suitableGoods: ['Commercial Goods', 'Hospitality Supplies', 'Mid-size Orders'],
    availability: 'Available',
    image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=800',
    description: 'Versatile mid-range cargo truck suitable for both urban deliveries and inter-city shuttle routes.',
    features: ['Hydraulic ramp', 'Spacious box body', 'Driver assistance camera']
  }
];

export const WAREHOUSES: Warehouse[] = [
  {
    id: 'chicago-hub',
    name: 'Chicago Central Logistics Hub',
    location: 'Chicago, IL',
    state: 'Illinois',
    lat: 41.8781,
    lng: -87.6298,
    totalCapacitySqFt: '450,000 sq ft',
    availableStorageSqFt: '85,000 sq ft',
    storageType: ['Ambient', 'Cold Storage', 'High-Bay Pallet Racking', 'Hazardous Materials'],
    cctvMonitoring: true,
    temperatureControlled: true,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    features: ['32 Loading Docks', 'Direct Interstate Access', 'Automated WMS Integration', '24/7 Security Guard Guarding']
  },
  {
    id: 'new-york-hub',
    name: 'New York Metro Freight Complex',
    location: 'Newark, NJ',
    state: 'New Jersey / NY',
    lat: 40.7357,
    lng: -74.1724,
    totalCapacitySqFt: '600,000 sq ft',
    availableStorageSqFt: '120,000 sq ft',
    storageType: ['Cross-Docking', 'E-Commerce Fulfillment', 'Biotech Cold Vault'],
    cctvMonitoring: true,
    temperatureControlled: true,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800',
    features: ['Close to Port Newark', 'Air Cargo Shuttle Dock', 'Robotic Pick-and-Pack', 'Bonded Customs Warehouse']
  },
  {
    id: 'dallas-hub',
    name: 'Dallas Distribution & Freight Yard',
    location: 'Dallas, TX',
    state: 'Texas',
    lat: 32.7767,
    lng: -96.7970,
    totalCapacitySqFt: '520,000 sq ft',
    availableStorageSqFt: '95,000 sq ft',
    storageType: ['Bulk Commodity', 'Industrial Storage', 'Ambient Pallet'],
    cctvMonitoring: true,
    temperatureControlled: false,
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=800',
    features: ['Rail Spur Loading', 'Heavy Crane Overhead', 'Cross-Dock Operations', 'Solar Powered Facility']
  },
  {
    id: 'los-angeles-hub',
    name: 'Los Angeles Pacific Seaport Hub',
    location: 'Long Beach, CA',
    state: 'California',
    lat: 33.7701,
    lng: -118.1937,
    totalCapacitySqFt: '750,000 sq ft',
    availableStorageSqFt: '140,000 sq ft',
    storageType: ['Container Drayage Yard', 'Cross-Docking', 'High-Tech Storage'],
    cctvMonitoring: true,
    temperatureControlled: true,
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800',
    features: ['Port of LA Direct Connection', 'Container De-stuffing', 'Air-Conditioned Pick Zone', 'Automated AGVs']
  },
  {
    id: 'atlanta-hub',
    name: 'Atlanta Southeast Freight Gateway',
    location: 'Atlanta, GA',
    state: 'Georgia',
    lat: 33.7490,
    lng: -84.3880,
    totalCapacitySqFt: '380,000 sq ft',
    availableStorageSqFt: '60,000 sq ft',
    storageType: ['Retail Fulfillment', 'Cold Storage', 'Standard Racking'],
    cctvMonitoring: true,
    temperatureControlled: true,
    image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=800',
    features: ['Hartsfield Air Cargo Link', 'Multi-temperature Zones', '24/7 Gate Check-in', 'Custom Labeling Center']
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'e-commerce',
    title: 'E-Commerce',
    description: 'Fast, automated order picking, 2-day nationwide fulfillment, and effortless return management for online retailers.',
    iconName: 'ShoppingCart',
    image: 'https://images.unsplash.com/photo-1556742049-0a67daf40955?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['Shopify & Amazon API Integration', 'Same-Day Order Pick & Pack', 'Hassle-Free Returns Portal'],
    complianceSpecs: 'PCI-DSS & ISO 27001 Data Security'
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description: 'Just-In-Time (JIT) raw material delivery, heavy equipment logistics, and inter-factory freight handling.',
    iconName: 'Factory',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['JIT Component Delivery', 'Heavy Machinery Transport', 'Factory Cross-Docking'],
    complianceSpecs: 'ISO 9001 Manufacturing Quality Standards'
  },
  {
    id: 'retail',
    title: 'Retail',
    description: 'Scheduled store replenishment, consolidated regional deliveries, and seasonal stock management.',
    iconName: 'Store',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['Store Replenishment Routes', 'Kitting & Garment-on-Hanger', 'Peak Season Surge Capacity'],
    complianceSpecs: 'Retail EDI & GS1 Barcode Compliance'
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Biotech',
    description: 'Ultra-secure temperature-monitored distribution for vaccines, medical devices, and hospital supplies.',
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['2°C to 8°C Cold Chain Transit', 'Stat Emergency Dispatch', 'Medical Device White-Glove'],
    complianceSpecs: 'FDA & Good Distribution Practice (GDP)'
  },
  {
    id: 'food-beverage',
    title: 'Food & Beverage',
    description: 'Sanitary refrigerated transportation and food-grade warehousing for perishable goods and beverages.',
    iconName: 'Utensils',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['Multi-Temperature Reefer Fleet', 'First-Expiry-First-Out (FEFO) Inventory', 'Sanitised Dock Operations'],
    complianceSpecs: 'HACCP & FSMA Compliant'
  },
  {
    id: 'automobile',
    title: 'Automobile',
    description: 'Spare parts distribution, finished vehicle transport, and assembly line component supply.',
    iconName: 'Car',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['Auto Spare Parts Warehousing', 'Enclosed Vehicle Carriers', 'Aftermarket Dispatch'],
    complianceSpecs: 'IATF 16949 Automotive Quality Standard'
  },
  {
    id: 'electronics',
    title: 'Electronics & High-Tech',
    description: 'ESD-safe high-security transport for sensitive microchips, consumer electronics, and IT servers.',
    iconName: 'Cpu',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['Anti-Static Packaging', 'Shock & Vibration Telemetry', 'Armed Escort Available'],
    complianceSpecs: 'TAPA FSR Class A Security Certification'
  },
  {
    id: 'pharmaceuticals',
    title: 'Pharmaceuticals',
    description: 'Certified thermal-controlled logistics for life-saving prescription medicines and lab samples.',
    iconName: 'Pill',
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['Cryogenic & Deep Freeze Options', 'Tamper-Evident Security Seals', 'Audit-Ready Temp Logs'],
    complianceSpecs: 'cGMP & World Health Org GDP'
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    description: 'Bulk grain, fertilizer, and agricultural produce transport from farms to processing plants.',
    iconName: 'Sprout',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['Hopper & Bulk Hauling', 'Seasonal Harvest Transport', 'Grain Silo Drayage'],
    complianceSpecs: 'USDA Organic & Feed Safety Standards'
  },
  {
    id: 'construction',
    title: 'Construction',
    description: 'Heavy steel, prefabricated concrete, and heavy machinery movement to urban build sites.',
    iconName: 'HardHat',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['Flatbed & Lowboy Trailers', 'On-Site Crane Unloading', 'Permit Escort Management'],
    complianceSpecs: 'OSHA Heavy Haul Safety Regulations'
  },
  {
    id: 'fashion',
    title: 'Fashion & Apparel',
    description: 'Garment-on-hanger (GOH) transport, seasonal launches, and luxury retail logistics.',
    iconName: 'Shirt',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['GOH Specially Fitted Trucks', 'Boutique Store Distribution', 'Reverse Logistics'],
    complianceSpecs: 'Dust & Humidity Controlled Storage'
  },
  {
    id: 'fmcg',
    title: 'FMCG',
    description: 'High-velocity consumer packaged goods distribution to distributors, wholesalers, and supermarkets.',
    iconName: 'PackageCheck',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800',
    keySolutions: ['High-Speed Pallet Turnover', 'Promotional Pack Assembly', 'Direct Store Delivery (DSD)'],
    complianceSpecs: 'ISO 22000 Food Safety System'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    clientName: 'Sarah Jenkins',
    role: 'VP of Global Supply Chain',
    company: 'Apex Tech Industries',
    serviceUsed: 'Air & Road Freight Integration',
    rating: 5,
    feedback: 'SwiftRoute transformed our North American component distribution. Their real-time telemetry gave us 100% visibility, and our on-time delivery rate rose from 88% to 99.4% in 90 days.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: '2',
    clientName: 'Michael Chang',
    role: 'Operations Director',
    company: 'FreshField Foods Corp',
    serviceUsed: 'Cold Chain Logistics',
    rating: 5,
    feedback: 'Transporting organic dairy requires zero margin for temperature deviation. SwiftRoute’s refrigerated reefers and continuous temperature monitoring ensure our products arrive fresh every single time.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: '3',
    clientName: 'Elena Rostova',
    role: 'Founder & CEO',
    company: 'Luxe Apparel Global',
    serviceUsed: 'E-Commerce Fulfillment & Warehousing',
    rating: 5,
    feedback: 'During Black Friday, SwiftRoute handled over 45,000 orders without a single pick error. Their Shopify integration was seamless and their team worked around the clock.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: '4',
    clientName: 'David Vance',
    role: 'Logistics Manager',
    company: 'Vanguard Automotive',
    serviceUsed: 'Heavy-Duty Road Freight',
    rating: 5,
    feedback: 'When an assembly line is waiting for critical steel stamping dies, delays cost thousands per hour. SwiftRoute’s express hot-shot transport has saved our production schedule multiple times.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'future-of-ai-in-supply-chain-2026',
    title: 'How AI and IoT Are Revolutionizing Modern Supply Chain Visibility in 2026',
    category: 'Supply Chain Management',
    author: 'Marcus Vance',
    authorRole: 'Chief Technology Officer',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    publishedDate: 'Aug 2, 2026',
    readTime: '5 min read',
    shortDescription: 'Explore how predictive algorithms, live IoT sensor streaming, and automated dispatch are eliminating shipping bottlenecks globally.',
    content: `Supply chains in 2026 are no longer reactive systems waiting for status calls. Artificial intelligence and IoT sensors have ushered in an era of hyper-visibility...`,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    tags: ['AI', 'IoT', 'Logistics Tech', 'Supply Chain']
  },
  {
    id: '2',
    slug: 'cold-chain-best-practices-pharma',
    title: 'Critical Cold Chain Standards for Pharmaceutical & Vaccine Transport',
    category: 'Logistics Trends',
    author: 'Dr. Aris Thorne',
    authorRole: 'Head of Quality Assurance',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    publishedDate: 'Jul 28, 2026',
    readTime: '7 min read',
    shortDescription: 'Key strategies for maintaining strict temperature compliance from manufacturing facility to final hospital receipt.',
    content: `Maintaining thermal stability across global transit lanes is critical for saving lives...`,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800',
    tags: ['Cold Chain', 'Pharma', 'Healthcare', 'Compliance']
  },
  {
    id: '3',
    slug: 'optimizing-last-mile-delivery-e-commerce',
    title: '5 Proven Strategies to Cut Last-Mile Delivery Costs by 25%',
    category: 'E-Commerce Delivery',
    author: 'Jessica Lin',
    authorRole: 'Last-Mile Director',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    publishedDate: 'Jul 20, 2026',
    readTime: '4 min read',
    shortDescription: 'Discover dynamic route clustering, micro-fulfillment centers, and customer notifications that streamline urban deliveries.',
    content: `The final leg of shipping represents up to 53% of overall logistics costs. Learn how modern algorithms optimize courier routes...`,
    image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=800',
    tags: ['Last Mile', 'E-Commerce', 'Efficiency', 'Costs']
  },
  {
    id: '4',
    slug: 'warehouse-automation-robotics-guide',
    title: 'The Rise of Autonomous Guided Vehicles (AGVs) in Smart Warehousing',
    category: 'Warehouse Management',
    author: 'Kevin O’Connor',
    authorRole: 'Lead Automation Engineer',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300',
    publishedDate: 'Jul 15, 2026',
    readTime: '6 min read',
    shortDescription: 'How automated pallet shifters and high-bay AS/RS systems quadruple storage density and accelerate order throughput.',
    content: `Modern warehouses are transforming into high-tech robotic nodes that operate seamlessly around the clock...`,
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800',
    tags: ['Warehousing', 'Robotics', 'Automation', 'WMS']
  }
];

export const FAQS = [
  {
    question: 'How can I track my shipment with SwiftRoute Logistics?',
    answer: 'You can easily track your shipment by entering your tracking number (e.g. SR-884920) in the tracking bar located on our homepage or navigation menu. You will see real-time updates, pickup locations, driver details, and estimated delivery times.'
  },
  {
    question: 'Which geographical locations do you serve?',
    answer: 'We provide nationwide ground freight across all 50 US states, Canada, and Mexico. Furthermore, our international ocean and air freight networks cover over 180 countries globally.'
  },
  {
    question: 'Do you provide same-day or express delivery services?',
    answer: 'Yes! Our SwiftRoute Express service offers same-day metropolitan delivery within 2 to 6 hours and expedited direct-drive hot-shot freight across major regional corridors.'
  },
  {
    question: 'Is shipment insurance available for high-value cargo?',
    answer: 'Yes. All shipments come with standard carrier liability, and we offer comprehensive full-value cargo insurance policies covering goods up to $5,000,000 against loss, theft, or damage.'
  },
  {
    question: 'Do you handle customs clearance for international shipping?',
    answer: 'Absolustely. Our in-house licensed customs brokers manage all import/export filings, tariff classifications, duty payments, and regulatory compliance worldwide.'
  },
  {
    question: 'Can I request a dedicated vehicle or container?',
    answer: 'Yes! We offer Full Truckload (FTL) and Full Container Load (FCL) bookings where an entire vehicle or container is dedicated exclusively to your cargo.'
  },
  {
    question: 'Do you handle fragile, hazardous, or temperature-sensitive goods?',
    answer: 'Yes. We specialize in cold-chain bio-pharma, hazardous materials (HAZMAT certified drivers), and fragile high-tech electronics with anti-static packaging and shock monitoring.'
  },
  {
    question: 'How is the delivery cost calculated?',
    answer: 'Delivery rates are calculated based on origin, destination distance, package weight/dimensions (whichever volumetric weight is higher), freight mode (Road, Air, Sea, Express), and any special requirements like temperature control.'
  }
];

export const MOCK_PHARMA_PRODUCTS: PharmaProduct[] = [
  {
    id: 'pharma-101',
    name: 'Amoxicillin 500mg Antibiotic Capsules',
    category: 'Prescription',
    price: 14.50,
    originalPrice: 19.99,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Broad-spectrum penicillin antibiotic for bacterial infections, respiratory & skin conditions.',
    fullDescription: 'Amoxicillin is an effective broad-spectrum antibiotic indicated for ear, nose, throat, urinary tract, and skin infections. Requires a valid doctor prescription.',
    dosageForm: 'Capsule',
    packSize: '30 Capsules / Bottle',
    inStock: true,
    stockCount: 120,
    requiresPrescription: true,
    manufacturer: 'Pfizer BioPharma',
    usageInstructions: 'Take 1 capsule every 8 hours with food as prescribed by physician.',
    warnings: 'Do not use if allergic to penicillin. Complete full course.'
  },
  {
    id: 'pharma-102',
    name: 'Paracetamol & Ibuporfen Pain Relief Extra',
    category: 'OTC',
    price: 8.99,
    originalPrice: 12.00,
    rating: 4.9,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Dual-action fast pain relief for fever, head aches, muscular pain & inflammation.',
    fullDescription: 'Formulated with clinical strength Paracetamol 500mg and Ibuprofen 200mg to target tough body pain, fever reduction, joint swelling, and migraine relief.',
    dosageForm: 'Caplet',
    packSize: '24 Tablets / Pack',
    inStock: true,
    stockCount: 450,
    requiresPrescription: false,
    manufacturer: 'Novartis Healthcare',
    usageInstructions: 'Take 1-2 caplets with water every 6 hours as needed. Max 6 per day.',
    warnings: 'Take with food or milk. Do not exceed recommended dosage.'
  },
  {
    id: 'pharma-103',
    name: 'Digital Upper Arm Blood Pressure Monitor',
    category: 'Medical Equipment',
    price: 49.99,
    originalPrice: 65.00,
    rating: 4.7,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Automatic BP monitor with irregular heartbeat detection & large LCD memory display.',
    fullDescription: 'Precision clinical accuracy digital blood pressure monitor with cuff size 22-42cm, 2-user memory recall (180 total readings), and color-coded WHO indicator.',
    dosageForm: 'Device',
    packSize: '1 Kit (Monitor + Cuff + Case)',
    inStock: true,
    stockCount: 45,
    requiresPrescription: false,
    manufacturer: 'Omron Healthcare',
    usageInstructions: 'Place cuff 2cm above elbow joint. Keep arm steady at heart level during test.',
    warnings: 'For monitoring purposes only. Consult doctor for clinical diagnosis.'
  },
  {
    id: 'pharma-104',
    name: 'Complete Emergency First Aid Trauma Kit',
    category: 'First Aid',
    price: 29.50,
    originalPrice: 38.00,
    rating: 4.9,
    reviewsCount: 204,
    image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=600&q=80',
    shortDescription: '150-piece hospital-grade emergency first aid kit with sterile dressings, shears & antiseptic.',
    fullDescription: 'Comprehensive waterproof EVA hard-case emergency medical kit for home, vehicle, or workplace. Contains CPR mask, burn gel, sterile bandages, trauma shears, and saline solution.',
    dosageForm: 'Kit',
    packSize: '150 Pieces / Case',
    inStock: true,
    stockCount: 85,
    requiresPrescription: false,
    manufacturer: 'MedSupply Co.',
    usageInstructions: 'Keep in easily accessible dry location. Inspect sterile seals annually.',
    warnings: 'Replace expired items immediately after use.'
  },
  {
    id: 'pharma-105',
    name: 'Vitamin D3 5000 IU High Potency Softgels',
    category: 'Vitamins & Wellness',
    price: 18.25,
    originalPrice: 24.99,
    rating: 4.9,
    reviewsCount: 512,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Essential immunity booster & bone strength support with organic coconut oil.',
    fullDescription: 'Bioavailable Cholecalciferol (Vitamin D3) suspended in cold-pressed coconut oil for max absorption. Supports immune system defenses, calcium absorption, and mood resilience.',
    dosageForm: 'Softgel',
    packSize: '120 Softgels / Bottle',
    inStock: true,
    stockCount: 300,
    requiresPrescription: false,
    manufacturer: 'NatureMade Wellness',
    usageInstructions: 'Take 1 softgel daily with meal containing healthy fats.',
    warnings: 'Keep out of reach of children. Consult doctor if pregnant.'
  },
  {
    id: 'pharma-106',
    name: 'Lipitor (Atorvastatin) 20mg Cholesterol Reducer',
    category: 'Prescription',
    price: 22.00,
    originalPrice: 28.50,
    rating: 4.8,
    reviewsCount: 96,
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Statin prescription medication for lowering LDL cholesterol & cardiovascular risk reduction.',
    fullDescription: 'Atorvastatin calcium is indicated to lower elevated total cholesterol, LDL-C, and triglycerides in adult patients with hypercholesterolemia. Doctor prescription required.',
    dosageForm: 'Tablet',
    packSize: '30 Tablets / Pack',
    inStock: true,
    stockCount: 90,
    requiresPrescription: true,
    manufacturer: 'Viatris Pharma',
    usageInstructions: 'Take 1 tablet once daily in evening with or without food.',
    warnings: 'Avoid grapefruit juice during treatment. Periodic liver enzyme checks recommended.'
  },
  {
    id: 'pharma-107',
    name: 'Non-Contact Infrared Forehead Thermometer',
    category: 'Medical Equipment',
    price: 34.99,
    originalPrice: 45.00,
    rating: 4.6,
    reviewsCount: 167,
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=600&q=80',
    shortDescription: '1-second instant fever reader with color fever alarm & silent night mode.',
    fullDescription: 'Medical grade infrared forehead scan thermometer featuring 32 measurement history memory, silent mute mode for sleeping babies, and instant fever alert LCD backlight.',
    dosageForm: 'Device',
    packSize: '1 Thermometer + 2 AAA Batteries',
    inStock: true,
    stockCount: 60,
    requiresPrescription: false,
    manufacturer: 'Braun Health',
    usageInstructions: 'Point 1-3cm away from forehead center and press trigger.',
    warnings: 'Clean lens with isopropyl alcohol wipe after each use.'
  },
  {
    id: 'pharma-108',
    name: 'Antiseptic Healing Ointment & Burn Gel 100g',
    category: 'First Aid',
    price: 11.40,
    originalPrice: 15.00,
    rating: 4.8,
    reviewsCount: 230,
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Soothing topical barrier for cuts, minor burns, dry skin, and wound healing.',
    fullDescription: 'Formulated with Neomycin, Polymyxin B, and Bacitracin Zinc with cooling aloe vera. Prevents skin infection, reduces scarring, and relieves burn pain fast.',
    dosageForm: 'Ointment',
    packSize: '100g Tube',
    inStock: true,
    stockCount: 210,
    requiresPrescription: false,
    manufacturer: 'Neosporin Care',
    usageInstructions: 'Clean affected area, apply thin layer 1 to 3 times daily.',
    warnings: 'For external use only. Avoid contact with eyes.'
  },
  {
    id: 'pharma-109',
    name: 'Metformin Hydrochloride 850mg Diabetes Control',
    category: 'Prescription',
    price: 16.80,
    originalPrice: 22.00,
    rating: 4.9,
    reviewsCount: 185,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Oral anti-diabetic agent for blood sugar regulation in Type 2 Diabetes.',
    fullDescription: 'First-line prescription medication for type 2 diabetes management. Improves insulin sensitivity and lowers hepatic glucose production. Prescription required.',
    dosageForm: 'Tablet',
    packSize: '60 Tablets / Box',
    inStock: true,
    stockCount: 75,
    requiresPrescription: true,
    manufacturer: 'Merck Healthcare',
    usageInstructions: 'Take with meal to reduce stomach upset as directed by physician.',
    warnings: 'Do not consume excessive alcohol while taking Metformin.'
  },
  {
    id: 'pharma-110',
    name: 'Fingertip Pulse Oximeter Oxygen Monitor',
    category: 'Medical Equipment',
    price: 24.99,
    originalPrice: 32.00,
    rating: 4.7,
    reviewsCount: 140,
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Accurate SpO2 oxygen saturation level & pulse rate reader with OLED screen.',
    fullDescription: 'Instant pulse oximeter for measuring arterial blood oxygen saturation (SpO2) and heart rate frequency. Features auto power off, lanyard, and battery low indicator.',
    dosageForm: 'Device',
    packSize: '1 Unit',
    inStock: true,
    stockCount: 95,
    requiresPrescription: false,
    manufacturer: 'Beurer Medical',
    usageInstructions: 'Insert index finger into rubber chamber, press power button, remain still.',
    warnings: 'Nail polish or cold fingers may affect reading accuracy.'
  },
  {
    id: 'pharma-111',
    name: 'Hydrating Electrolyte Rehydration Powder (Lemon-Lime)',
    category: 'Vitamins & Wellness',
    price: 15.99,
    originalPrice: 20.00,
    rating: 4.9,
    reviewsCount: 380,
    image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Rapid cellular hydration mix with Potassium, Sodium, Magnesium & Vitamin C.',
    fullDescription: 'Scientifically balanced WHO formula for fast oral rehydration. Ideal for dehydration from exercise, illness, heat, or travel. Gluten-free and non-GMO.',
    dosageForm: 'Powder Stick',
    packSize: '16 Sticks / Box',
    inStock: true,
    stockCount: 260,
    requiresPrescription: false,
    manufacturer: 'LiquidIV Labs',
    usageInstructions: 'Mix 1 stick packet thoroughly into 16 oz (500ml) of cool water.',
    warnings: 'Consult doctor if suffering from kidney disease or sodium restrictions.'
  },
  {
    id: 'pharma-112',
    name: 'Gentle Sensitive Skin Moisturizing Lotion 500ml',
    category: 'Personal Care',
    price: 16.50,
    originalPrice: 21.00,
    rating: 4.8,
    reviewsCount: 295,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Dermatologist recommended daily soothing barrier repair lotion with ceramides.',
    fullDescription: 'Dermatologist-tested fragrance-free lotion with 3 essential ceramides and hyaluronic acid. Provides 48-hour continuous hydration for dry, eczema-prone skin.',
    dosageForm: 'Lotion Pump',
    packSize: '500ml Pump Bottle',
    inStock: true,
    stockCount: 180,
    requiresPrescription: false,
    manufacturer: 'CeraVe Derma',
    usageInstructions: 'Apply liberally as often as needed or as directed by a physician.',
    warnings: 'For external skin application only.'
  }
];

