export interface Room {
  id: number;
  name: string;
  type: 'Single' | 'Double' | 'Suite' | 'Deluxe';
  price: number;
  image: string;
  description: string;
  amenities: string[];
  maxGuests: number;
  size: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Executive Suite",
    type: "Suite",
    price: 299,
    image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Luxurious suite with panoramic city views and premium amenities",
    amenities: ["King Size Bed", "City View", "Mini Bar", "Work Desk", "Premium WiFi"],
    maxGuests: 2,
    size: "65 m²"
  },
  {
    id: 2,
    name: "Deluxe Ocean Room",
    type: "Deluxe",
    price: 199,
    image: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Beautiful room with stunning ocean views and modern comforts",
    amenities: ["Queen Size Bed", "Ocean View", "Balcony", "Coffee Machine", "Free WiFi"],
    maxGuests: 2,
    size: "45 m²"
  },
  {
    id: 3,
    name: "Classic Double Room",
    type: "Double",
    price: 149,
    image: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Comfortable double room perfect for couples or business travelers",
    amenities: ["Double Bed", "Garden View", "Air Conditioning", "Safe", "Free WiFi"],
    maxGuests: 2,
    size: "35 m²"
  },
  {
    id: 4,
    name: "Standard Single Room",
    type: "Single",
    price: 99,
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Cozy single room ideal for solo travelers seeking comfort",
    amenities: ["Single Bed", "Desk Area", "Air Conditioning", "Private Bath", "Free WiFi"],
    maxGuests: 1,
    size: "25 m²"
  },
  {
    id: 5,
    name: "Presidential Suite",
    type: "Suite",
    price: 499,
    image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "The pinnacle of luxury with separate living area and premium services",
    amenities: ["King Size Bed", "Separate Living Room", "Premium Minibar", "Butler Service", "Private Terrace"],
    maxGuests: 4,
    size: "120 m²"
  },
  {
    id: 6,
    name: "Garden View Double",
    type: "Double",
    price: 179,
    image: "https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Peaceful room overlooking our beautiful landscaped gardens",
    amenities: ["Double Bed", "Garden View", "Sitting Area", "Coffee Station", "Free WiFi"],
    maxGuests: 2,
    size: "40 m²"
  }
];