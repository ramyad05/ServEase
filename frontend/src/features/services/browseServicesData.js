export const serviceCategories = [
  "Home Services",
  "Cleaning Services",
  "Education",
  "Technical Services",
  "Vehicle Services",
  "Personal Care",
];

export const serviceLocations = ["Bengaluru", "Chennai", "Delhi", "Hyderabad", "Mumbai", "Pune"];

export const browseServices = [
  { id: "ac-repair", name: "AC Repair & Service", provider: "Arjun Mehta", category: "Home Services", price: 799, rating: 4.8, location: "Bengaluru" },
  { id: "deep-home-cleaning", name: "Deep Home Cleaning", provider: "NeatNest Professionals", category: "Cleaning Services", price: 1299, rating: 4.9, location: "Mumbai" },
  { id: "math-tutor", name: "Mathematics Tutoring", provider: "Priya Sharma", category: "Education", price: 500, rating: 4.7, location: "Delhi" },
  { id: "laptop-repair", name: "Laptop Repair", provider: "TechCare Solutions", category: "Technical Services", price: 650, rating: 4.6, location: "Hyderabad" },
  { id: "car-service", name: "Full Car Service", provider: "DriveRight Garage", category: "Vehicle Services", price: 1499, rating: 4.8, location: "Pune" },
  { id: "hair-styling", name: "Hair Styling at Home", provider: "Meera Beauty Studio", category: "Personal Care", price: 899, rating: 4.9, location: "Chennai" },
  { id: "plumbing-repair", name: "Plumbing Repairs", provider: "Reliable Fixers", category: "Home Services", price: 399, rating: 4.5, location: "Bengaluru" },
  { id: "move-out-cleaning", name: "Move-out Cleaning", provider: "Sparkle & Shine", category: "Cleaning Services", price: 999, rating: 4.7, location: "Delhi" },
  { id: "english-tutor", name: "English Conversation Classes", provider: "Rohan Iyer", category: "Education", price: 450, rating: 4.8, location: "Chennai" },
  { id: "phone-screen-repair", name: "Phone Screen Replacement", provider: "QuickFix Mobiles", category: "Technical Services", price: 1199, rating: 4.6, location: "Mumbai" },
  { id: "bike-maintenance", name: "Bike Maintenance", provider: "MotoPro Services", category: "Vehicle Services", price: 599, rating: 4.7, location: "Hyderabad" },
  { id: "wellness-massage", name: "Wellness Massage", provider: "CalmCare Wellness", category: "Personal Care", price: 1099, rating: 4.9, location: "Pune" },
];

export function getServiceById(serviceId) {
  return browseServices.find((service) => service.id === serviceId);
}
