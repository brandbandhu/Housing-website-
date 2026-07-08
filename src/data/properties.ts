import prop1 from "@/assets/prop-1.jpg";
import prop2 from "@/assets/prop-2.jpg";
import prop3 from "@/assets/prop-3.jpg";
import prop4 from "@/assets/prop-4.jpg";
import prop5 from "@/assets/prop-5.jpg";
import prop6 from "@/assets/prop-6.jpg";

export const IMAGES = [prop1, prop2, prop3, prop4, prop5, prop6];

export type Property = {
  id: string;
  title: string;
  builder: string;
  location: string;
  city: string;
  price: string;
  priceValue: number;
  bhk: string;
  area: string;
  type: "Buy" | "Rent" | "Commercial" | "PG" | "Plot";
  propertyType: string;
  image: string;
  amenities: string[];
  possession: string;
  postedBy: string;
  offer?: string;
  featured?: boolean;
};

export const PROPERTIES: Property[] = [
  { id: "p1", title: "Vista Orchid Ville", builder: "Vista Group", location: "Poonamallee", city: "Chennai", price: "₹68.4 L - 1.2 Cr", priceValue: 6840000, bhk: "2, 3 BHK", area: "1050-1580 sqft", type: "Buy", propertyType: "Apartment", image: prop1, amenities: ["Pool","Gym","Garden","Security"], possession: "Dec 2026", postedBy: "Builder", offer: "No EMI till possession", featured: true },
  { id: "p2", title: "Ananda The Drizzle", builder: "Ananda Homes", location: "Kondapur", city: "Hyderabad", price: "₹1.15 Cr - 1.8 Cr", priceValue: 11500000, bhk: "3, 4 BHK", area: "1620-2340 sqft", type: "Buy", propertyType: "Apartment", image: prop3, amenities: ["Clubhouse","Pool","Kids Play","Gym"], possession: "Ready to Move", postedBy: "Builder", featured: true },
  { id: "p3", title: "Kohinoor Abhimaan", builder: "Kohinoor", location: "Kondhwa", city: "Pune", price: "₹78.5 L - 98 L", priceValue: 7850000, bhk: "2, 3 BHK", area: "980-1440 sqft", type: "Buy", propertyType: "Apartment", image: prop4, amenities: ["Gym","Terrace","Security","Parking"], possession: "Jun 2026", postedBy: "Builder", offer: "Assured gifts", featured: true },
  { id: "p4", title: "Sunshine Destino", builder: "Sunshine Realty", location: "Manikonda", city: "Hyderabad", price: "₹1.45 Cr - 2.1 Cr", priceValue: 14500000, bhk: "3, 4 BHK", area: "1750-2450 sqft", type: "Buy", propertyType: "Apartment", image: prop2, amenities: ["Pool","Spa","Gym","Concierge"], possession: "Mar 2027", postedBy: "Builder", featured: true },
  { id: "p5", title: "The Cascades Neopolis", builder: "Cascade Developers", location: "Kokapet", city: "Hyderabad", price: "₹2.1 Cr - 3.4 Cr", priceValue: 21000000, bhk: "3, 4, 5 BHK", area: "2100-3500 sqft", type: "Buy", propertyType: "Luxury Apartment", image: prop1, amenities: ["Pool","Sky Lounge","Gym","Valet"], possession: "Dec 2027", postedBy: "Builder", offer: "Limited units", featured: true },
  { id: "p6", title: "SV Avenues Villa", builder: "SV Builders", location: "Gachibowli", city: "Hyderabad", price: "₹31.2 L", priceValue: 3120000, bhk: "2 BHK", area: "820 sqft", type: "Buy", propertyType: "Villa", image: prop2, amenities: ["Garden","Parking"], possession: "Ready to Move", postedBy: "Owner" },
  { id: "p7", title: "Konark Grand Casa", builder: "Konark Group", location: "Wagholi", city: "Pune", price: "₹39.1 L - 1.07 Cr", priceValue: 3910000, bhk: "2, 3 BHK", area: "890-1620 sqft", type: "Buy", propertyType: "Apartment", image: prop3, amenities: ["Pool","Gym","Kids Play"], possession: "Aug 2026", postedBy: "Builder" },
  { id: "p8", title: "Manthan Acropolis", builder: "Manthan", location: "Andheri West", city: "Mumbai", price: "₹49.5 L - 1.03 Cr", priceValue: 4950000, bhk: "1 RK, 1 BHK", area: "320-680 sqft", type: "Buy", propertyType: "Apartment", image: prop4, amenities: ["Gym","Security"], possession: "Ready to Move", postedBy: "Builder" },
  { id: "p9", title: "Sattva Green Groves", builder: "Sattva Group", location: "Devanahalli", city: "Bangalore", price: "₹37.74 L onwards", priceValue: 3774000, bhk: "Plots", area: "1200-2400 sqft", type: "Plot", propertyType: "Residential Plot", image: prop6, amenities: ["Gated","Roads","Water"], possession: "Ready", postedBy: "Builder" },
  { id: "p10", title: "Palm Grove Residency", builder: "Palm Estates", location: "Whitefield", city: "Bangalore", price: "₹28,000 / month", priceValue: 28000, bhk: "2 BHK", area: "1150 sqft", type: "Rent", propertyType: "Apartment", image: prop5, amenities: ["Gym","Pool","Parking"], possession: "Immediate", postedBy: "Owner" },
  { id: "p11", title: "Urban Suites", builder: "Urban Living", location: "HSR Layout", city: "Bangalore", price: "₹45,000 / month", priceValue: 45000, bhk: "3 BHK", area: "1580 sqft", type: "Rent", propertyType: "Apartment", image: prop1, amenities: ["Fully Furnished","Gym","Security"], possession: "Immediate", postedBy: "Owner" },
  { id: "p12", title: "Metro Business Hub", builder: "Metro Corp", location: "BKC", city: "Mumbai", price: "₹4.5 Cr", priceValue: 45000000, bhk: "Office Space", area: "2400 sqft", type: "Commercial", propertyType: "Office", image: prop1, amenities: ["Parking","Cafeteria","24x7"], possession: "Ready", postedBy: "Builder" },
  { id: "p13", title: "Prime Retail Plaza", builder: "Prime Group", location: "Connaught Place", city: "Delhi", price: "₹2.8 Cr", priceValue: 28000000, bhk: "Shop", area: "980 sqft", type: "Commercial", propertyType: "Retail", image: prop4, amenities: ["Footfall","Parking"], possession: "Ready", postedBy: "Owner" },
  { id: "p14", title: "Nest Co-Living", builder: "Nest Living", location: "Koramangala", city: "Bangalore", price: "₹12,500 / month", priceValue: 12500, bhk: "Single, Shared", area: "Room", type: "PG", propertyType: "Co-Living", image: prop5, amenities: ["Wi-Fi","Meals","Laundry","AC"], possession: "Immediate", postedBy: "Operator" },
  { id: "p15", title: "Zenith PG for Women", builder: "Zenith PG", location: "Hinjewadi", city: "Pune", price: "₹9,800 / month", priceValue: 9800, bhk: "Twin Sharing", area: "Room", type: "PG", propertyType: "PG", image: prop5, amenities: ["Meals","Security","Wi-Fi"], possession: "Immediate", postedBy: "Operator" },
];

export const DEVELOPERS = [
  { id: "d1", name: "EON7 Developers", initials: "E7", est: 2011, projects: 24, desc: "Premium residential developer known for landscaped communities." , top: ["Vista Orchid Ville","Emerald Heights"] },
  { id: "d2", name: "Asset Tree Homes", initials: "AT", est: 2008, projects: 42, desc: "Building affordable-luxury homes across South India." , top: ["Green Groves","Palm Residency"] },
  { id: "d3", name: "Assetz Property Group", initials: "AP", est: 2006, projects: 38, desc: "Design-led homes with a focus on wellness and sustainability." , top: ["Marq","Soul & Soil"] },
  { id: "d4", name: "Akshita Infra", initials: "AI", est: 2014, projects: 18, desc: "Emerging Hyderabad developer with modern high-rises." , top: ["Ananda The Drizzle"] },
  { id: "d5", name: "Ruby Builders", initials: "RB", est: 2001, projects: 56, desc: "Trusted legacy builder with pan-India footprint." , top: ["Ruby Crest","Ruby Enclave"] },
];

export const ARTICLES = [
  { id: "a1", title: "Top 5 Emerging Real Estate Micro-Markets in 2026", date: "Jul 2, 2026", author: "Aditi Rao", category: "Insights", excerpt: "From Kokapet to Wakad, here are the neighborhoods driving India's next wave of urban living." },
  { id: "a2", title: "How the New Home Loan Rate Cut Changes Buying Power", date: "Jun 24, 2026", author: "Rohit Menon", category: "Finance", excerpt: "A 25 bps cut translates to real savings — we break down the math for a ₹80 L loan." },
  { id: "a3", title: "The Rise of Sustainable Homes: What Buyers Want in 2026", date: "Jun 12, 2026", author: "Meera Kapoor", category: "Trends", excerpt: "Solar-ready homes, water-positive campuses and IGBC certifications are non-negotiable." },
];
