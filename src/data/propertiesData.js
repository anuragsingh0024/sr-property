// S.R Property - Premium Real Estate Mock Data

export const properties = [
  {
    id: 1,
    title: "The Grand Regal Villa",
    price: "₹4.75 Cr",
    numericPrice: 47500000,
    type: "Luxury Villas",
    purpose: "Buy",
    location: "Sector 150, Noida",
    city: "Noida",
    beds: "4 BHK",
    baths: 5,
    area: "4,250 sq.ft",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&w=1200&q=80"
    ],
    tag: "Featured",
    amenities: ["Private Swimming Pool", "Smart Home Automation", "Private Elevators", "Modular Kitchen", "Home Theater", "24/7 Power Backup"],
    agent: {
      name: "S.R. Sharma",
      role: "Managing Director",
      phone: "+91 8181813168",
      email: "srsharma@srproperty.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    },
    description: "An architectural masterpiece in the heart of Sector 150, Noida. The Grand Regal Villa represents ultra-luxury living. This independent 4 BHK villa features soaring double-height ceilings, a private temperature-controlled infinity pool, smart home capabilities powered by Apple HomeKit, a premium fully-fitted kitchen, and gorgeous landscaped lawns on a 500 square yard plot."
  },
  {
    id: 2,
    title: "Skye View Heights Penthouse",
    price: "₹8.20 Cr",
    numericPrice: 82000000,
    type: "Apartments",
    purpose: "Buy",
    location: "Sushant Lok, Gurgaon (Delhi NCR)",
    city: "Delhi NCR",
    beds: "5 BHK",
    baths: 6,
    area: "6,800 sq.ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=1200&q=80"
    ],
    tag: "Luxury",
    amenities: ["Panoramic Skyline Views", "Private Terrace Garden", "Jacuzzi", "State-of-the-Art Gym", "4 Car Parking Bays", "Concierge Desk"],
    agent: {
      name: "Rishi Verma",
      role: "Senior Investment Partner",
      phone: "+91 8181813168",
      email: "rishi.verma@srproperty.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
    },
    description: "Occupying the top two floors of Delhi NCR's most prestigious skyscraper tower, this duplex penthouse offers unmatched 360-degree panoramic skyline views. Completed in late 2025, the unit features customized Italian marble flooring, high-end acoustic soundproofing, an expansive wrap-around deck, outdoor Jacuzzi, and dedicated private access."
  },
  {
    id: 3,
    title: "Modern Oasis Residences",
    price: "₹1.45 Cr",
    numericPrice: 14500000,
    type: "Apartments",
    purpose: "Buy",
    location: "Omega 1, Greater Noida",
    city: "Greater Noida",
    beds: "3 BHK",
    baths: 3,
    area: "1,950 sq.ft",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ],
    tag: "New Launch",
    amenities: ["Clubhouse Membership", "Kids Play Zone", "Tennis Courts", "Jogging Track", "Intercom Facility", "24/7 Security guarding"],
    agent: {
      name: "S.R. Sharma",
      role: "Managing Director",
      phone: "+91 8181813168",
      email: "srsharma@srproperty.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    },
    description: "Designed for premium modern living, Modern Oasis Residences in Omega 1 offers a gorgeous 3 BHK layout built with absolute efficiency. High-speed elevators, three large balconies with view of lush parklands, modular storage systems, and immediate proximity to the Metro station make this property the perfect home for family living."
  },
  {
    id: 4,
    title: "Urban Corporate Plaza",
    price: "₹2.25 Cr",
    numericPrice: 22500000,
    type: "Commercial Shops",
    purpose: "Buy",
    location: "Sector 62, Noida",
    city: "Noida",
    beds: "Office Space",
    baths: 2,
    area: "1,550 sq.ft",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
    ],
    tag: "Trending",
    amenities: ["Central Air Conditioning", "High-speed Fiber Internet", "Conference Room Suite", "Reception Lounge", "Underground Parking", "Cafeteria Complex"],
    agent: {
      name: "Rishi Verma",
      role: "Senior Investment Partner",
      phone: "+91 8181813168",
      email: "rishi.verma@srproperty.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
    },
    description: "An exceptional commercial investment opportunity in Noida's premier office corridor: Sector 62. This premium office unit comes fully furnished with state-of-the-art workstations, dedicated managers cabins, glass-partitioned board rooms, and a professional reception lobby. Ideal for IT firms, corporate consultancies, or rental yields."
  },
  {
    id: 5,
    title: "Elegant Family Flat",
    price: "₹72 Lakhs",
    numericPrice: 7200000,
    type: "2BHK",
    purpose: "Buy",
    location: "Indirapuram, Ghaziabad",
    city: "Ghaziabad",
    beds: "2 BHK",
    baths: 2,
    area: "1,150 sq.ft",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80"
    ],
    tag: "Best Value",
    amenities: ["Gated Community Security", "Reserved Stilt Parking", "Modular Wardrobes", "RO Water System", "Local Market Proximity", "Community Hall"],
    agent: {
      name: "S.R. Sharma",
      role: "Managing Director",
      phone: "+91 8181813168",
      email: "srsharma@srproperty.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    },
    description: "Located in the bustling neighborhood of Indirapuram, Ghaziabad, this premium 2 BHK flat balances affordability and class. Featuring a modern semi-modular kitchen, updated electrical and bathroom fittings, large windows for optimal cross-ventilation, and a secure gated neighborhood ideal for small families."
  },
  {
    id: 6,
    title: "Metro Plaza Premium Boutique",
    price: "₹1.10 Cr",
    numericPrice: 11000000,
    type: "Commercial Shops",
    purpose: "Buy",
    location: "Rajnagar Extension, Ghaziabad",
    city: "Ghaziabad",
    beds: "Retail Shop",
    baths: 1,
    area: "850 sq.ft",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80"
    ],
    tag: "High ROI",
    amenities: ["Wide High-Street Frontage", "Heavy Footfall Location", "Dedicated Utility Meter", "Fire Sprinkler System", "Escalator Access", "Valet Parking"],
    agent: {
      name: "Rishi Verma",
      role: "Senior Investment Partner",
      phone: "+91 8181813168",
      email: "rishi.verma@srproperty.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
    },
    description: "A prime high-street commercial retail space located on the ground floor of Metro Plaza, Rajnagar Extension. Boasting premium glass frontage and massive daily pedestrian traffic, this retail spot is perfect for flagship fashion labels, premium cafes, or high-end electronics stores."
  },
  {
    id: 7,
    title: "Contemporary Skyline Suite",
    price: "₹38,000/mo",
    numericPrice: 38000,
    type: "Apartments",
    purpose: "Rent",
    location: "Sector 76, Noida",
    city: "Noida",
    beds: "2 BHK",
    baths: 2,
    area: "1,200 sq.ft",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
    ],
    tag: "For Rent",
    amenities: ["Fully Furnished Interiors", "High-Speed Wi-Fi", "Daily Housekeeping Facility", "Gym & Pool Pass", "Assigned Parking Spot", "Laundromat"],
    agent: {
      name: "S.R. Sharma",
      role: "Managing Director",
      phone: "+91 8181813168",
      email: "srsharma@srproperty.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    },
    description: "A gorgeous, fully furnished 2 BHK apartment in Sector 76, Noida. Features modern scandinavian aesthetics, complete electrical appliances (smart TV, refrigerator, microwave, air conditioners in all rooms), elegant layout, and a private balcony overlooking Noida's skyline. Move-in ready."
  },
  {
    id: 8,
    title: "Executive Business Flat",
    price: "₹65,000/mo",
    numericPrice: 65000,
    type: "Apartments",
    purpose: "Rent",
    location: "Greater Noida West",
    city: "Greater Noida",
    beds: "3 BHK",
    baths: 3,
    area: "1,750 sq.ft",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672090438-21150c42d632?auto=format&fit=crop&w=1200&q=80"
    ],
    tag: "Executive Rent",
    amenities: ["Double Glazed Windows", "Luxury Washrooms", "Modern Wardrobes", "Power Backup (100%)", "Tennis & Basketball Court", "Kids Daycare Center"],
    agent: {
      name: "Rishi Verma",
      role: "Senior Investment Partner",
      phone: "+91 8181813168",
      email: "rishi.verma@srproperty.com",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80"
    },
    description: "Offering premium quality finishes and a highly functional layout, this 3 BHK executive apartment in Greater Noida West features luxury premium woodwork, fully modern vitrified tiles, customized lighting systems, and is ready for immediate corporate or family leasing."
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Vikram Malhotra",
    role: "CEO, TechVisions India",
    review: "S.R Property helped us secure our commercial corporate headquarters in Sector 62, Noida. Their professionalism, attention to transactional detail, and legal guidance were absolute first-class. Highly recommended for premium corporate investments.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Aanya Singhal",
    role: "Premium Homeowner",
    review: "Finding a reliable villa in Noida was challenging until we met Mr. S.R. Sharma. He understood our needs immediately and showed us custom options matching our style. Their team handled registration and compliance seamlessly. Truly a luxury real estate advisory.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Amit & Priya Goel",
    role: "Investors",
    review: "We have bought three properties through S.R Property. The transparent valuations and smooth process they ensure are unmatched in the Delhi NCR real estate industry. We trust them completely with our portfolio expansion.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
  }
];

export const achievements = [
  { value: "5+ Years", label: "Professional Experience" },
  { value: "500+", label: "Properties Handled" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "4.9★", label: "Google Business Rating" }
];

export const whyChooseUs = [
  {
    title: "Verified Properties",
    description: "Every listing undergoes strict legal vetting, RERA checks, and owner background verification for absolute peace of mind.",
    icon: "verified"
  },
  {
    title: "Best Prices",
    description: "Direct pricing negotiations with no inflated rates or hidden middleman charges. Best market valuations guaranteed.",
    icon: "price"
  },
  {
    title: "Trusted Agents",
    description: "Professional real estate advisors with deep insights of Noida, Greater Noida, and Delhi NCR zoning regulations.",
    icon: "agent"
  },
  {
    title: "Legal Assistance",
    description: "Complete hands-on management of Registry paperwork, bank home loans, municipal approvals, and tax certifications.",
    icon: "legal"
  },
  {
    title: "Fast Process",
    description: "Optimized workflows ensuring property evaluation, document submission, and title transfers are completed swiftly.",
    icon: "fast"
  },
  {
    title: "Customer Support",
    description: "A dedicated post-sales client relation officer to help with keys transfer, society check-ins, and utilities setup.",
    icon: "support"
  }
];

export const categories = [
  {
    title: "Apartments",
    count: "180+ Properties",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80",
    slug: "Apartments"
  },
  {
    title: "Luxury Villas",
    count: "65+ Properties",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=400&q=80",
    slug: "Luxury Villas"
  },
  {
    title: "Commercial Shops",
    count: "45+ Properties",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80",
    slug: "Commercial Shops"
  },
  {
    title: "Luxury Homes",
    count: "110+ Properties",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
    slug: "Luxury"
  },
  {
    title: "Rental Properties",
    count: "95+ Properties",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80",
    slug: "Rent"
  },
  {
    title: "Plots & Land",
    count: "50+ Plots",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80",
    slug: "Plots"
  }
];

export const galleryItems = [
  {
    id: 1,
    category: "Villas",
    title: "Regal Villa Exterior",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    category: "Interiors",
    title: "Luxury Living Room",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    category: "Kitchens",
    title: "Contemporary Kitchen",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    category: "Bedrooms",
    title: "Master Suite",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    category: "Exteriors",
    title: "High-Rise Facade",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    category: "Interiors",
    title: "Private Penthouse Spa",
    image: "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=800&q=80"
  }
];
