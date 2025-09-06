import React, { useState } from 'react';
import { Users, Maximize, Wifi, Car, Coffee, Star } from 'lucide-react';
import { Room } from '../data/rooms';
import BookingForm from './BookingForm';

interface RoomCardProps {
  room: Room;
  featured?: boolean;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, featured = false }) => {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const amenityIcons: { [key: string]: JSX.Element } = {
    'Free WiFi': <Wifi className="h-4 w-4" />,
    'Premium WiFi': <Wifi className="h-4 w-4" />,
    'Coffee Machine': <Coffee className="h-4 w-4" />,
    'Coffee Station': <Coffee className="h-4 w-4" />,
    'Parking': <Car className="h-4 w-4" />,
  };

  const getAmenityIcon = (amenity: string) => {
    return amenityIcons[amenity] || <Star className="h-4 w-4" />;
  };

  if (showBookingForm) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-4 border-b flex justify-between items-center">
            <h2 className="text-xl font-bold">{room.name}</h2>
            <button
              onClick={() => setShowBookingForm(false)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          <div className="p-4">
            <BookingForm roomId={room.id} roomName={room.name} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 ${
      featured ? 'ring-2 ring-amber-500' : ''
    }`}>
      {/* Room Image */}
      <div className="relative h-64 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
            <div className="text-gray-400">Loading...</div>
          </div>
        )}
        <img
          src={room.image}
          alt={room.name}
          className={`w-full h-full object-cover transition-all duration-500 hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {featured && (
          <div className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
        
        <div className="absolute top-4 right-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {room.type}
        </div>
      </div>

      {/* Room Details */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900">{room.name}</h3>
          <div className="text-right">
            <span className="text-2xl font-bold text-amber-600">${room.price}</span>
            <span className="text-gray-500 text-sm">/night</span>
          </div>
        </div>

        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          {room.description}
        </p>

        {/* Room Info */}
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <Users className="h-4 w-4" />
            <span>Up to {room.maxGuests} guests</span>
          </div>
          <div className="flex items-center space-x-1">
            <Maximize className="h-4 w-4" />
            <span>{room.size}</span>
          </div>
        </div>

        {/* Amenities */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-900 mb-2">Amenities</h4>
          <div className="grid grid-cols-1 gap-2">
            {room.amenities.slice(0, 3).map((amenity, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                {getAmenityIcon(amenity)}
                <span>{amenity}</span>
              </div>
            ))}
            {room.amenities.length > 3 && (
              <div className="text-sm text-amber-600 font-medium">
                +{room.amenities.length - 3} more amenities
              </div>
            )}
          </div>
        </div>

        {/* Book Button */}
        <button
          onClick={() => setShowBookingForm(true)}
          className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default RoomCard;