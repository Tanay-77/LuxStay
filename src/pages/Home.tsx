import React from 'react';
import Hero from '../components/Hero';
import RoomCard from '../components/RoomCard';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import { rooms } from '../data/rooms';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, MapPin, Phone, Mail } from 'lucide-react';

const Home: React.FC = () => {
  const featuredRooms = rooms.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Experience Luxury Like Never Before
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At LuxStay Hotel, we redefine hospitality with our commitment to excellence. 
                From our elegantly appointed rooms to our world-class amenities, every detail 
                is designed to exceed your expectations and create unforgettable memories.
              </p>
              <div className="space-y-3">
                {[
                  'Premium accommodations with modern amenities',
                  '24/7 concierge service and room service',
                  'State-of-the-art fitness center and spa',
                  'Fine dining restaurant and rooftop bar'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury hotel interior"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-amber-500 text-white p-6 rounded-lg shadow-lg">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm">Happy Guests</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Rooms
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our most popular accommodations, each designed to provide 
              the perfect blend of comfort, luxury, and modern amenities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} featured={room.id === 1} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/rooms"
              className="inline-flex items-center bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              View All Rooms
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Have questions about your stay? Our friendly staff is here to help you 24/7
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600">
                123 Luxury Avenue<br />
                Resort City, RC 12345
              </p>
            </div>

            <div className="text-center p-6 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600">
                +1 (555) 123-4567<br />
                Available 24/7
              </p>
            </div>

            <div className="text-center p-6 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600">
                info@luxstay.com<br />
                reservations@luxstay.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;