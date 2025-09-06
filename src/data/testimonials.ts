export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "New York, USA",
    rating: 5,
    comment: "Absolutely stunning hotel! The service was impeccable and the views from our suite were breathtaking. Will definitely be returning!",
    date: "December 2024",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "London, UK",
    rating: 5,
    comment: "The perfect blend of luxury and comfort. The staff went above and beyond to make our anniversary special. Highly recommend!",
    date: "November 2024",
    avatar: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    location: "Madrid, Spain",
    rating: 5,
    comment: "Exceptional experience from check-in to check-out. The rooms are beautifully designed and the amenities are top-notch.",
    date: "October 2024",
    avatar: "https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    id: 4,
    name: "David Thompson",
    location: "Sydney, Australia",
    rating: 4,
    comment: "Great location and fantastic service. The booking process was seamless and the staff was very accommodating.",
    date: "September 2024",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    id: 5,
    name: "Lisa Wang",
    location: "Tokyo, Japan",
    rating: 5,
    comment: "A truly memorable stay. The attention to detail and personalized service made this hotel stand out from the rest.",
    date: "August 2024",
    avatar: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100"
  }
];