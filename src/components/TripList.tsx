"use client";

import TripCard from "./TripCard";
import { Trip } from "@/types/trip";

type TripListProps = {
    trips: Trip[];
    onSelect: (trip: Trip) => void;
};

export default function TripList({ trips, onSelect }: TripListProps) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} onSelect={onSelect} />
            ))}
        </div>
    );
}
