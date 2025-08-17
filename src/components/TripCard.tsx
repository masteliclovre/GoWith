"use client";

import { Trip } from "@/types/trip";

type TripCardProps = {
    trip: Trip;
    onSelect: (trip: Trip) => void;
};

export default function TripCard({ trip, onSelect }: TripCardProps) {
    return (
        <div
            className="p-4 border rounded-lg shadow hover:shadow-lg transition cursor-pointer"
            onClick={() => onSelect(trip)}
        >
            <h2 className="text-xl font-semibold">{trip.title}</h2>
            <p className="text-gray-600">{trip.date}</p>
            <p className="text-gray-800">Cijena: {trip.price}€</p>
            <p className="italic">Stil: {trip.style}</p>
            <p className="text-yellow-500">⭐ {trip.rating}</p>
        </div>
    );
}
