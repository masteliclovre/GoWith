"use client";

import { useState } from "react";
import TripList from "@/components/TripList";
import TripForm from "@/components/TripForm";
import { Trip, Application } from "@/types/trip";

export default function HomePage() {
  const [trips] = useState<Trip[]>([
    { id: 1, title: "Planinarenje na Velebitu", date: "2025-09-10", price: 50, style: "Planinarenje", rating: 4.5 },
    { id: 2, title: "Kajak na Mrežnici", date: "2025-09-15", price: 70, style: "Avantura", rating: 4.7 },
    { id: 3, title: "Vinski tour Istra", date: "2025-09-20", price: 100, style: "Gastro", rating: 4.8 },
  ]);

  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);

  const handleSelectTrip = (trip: Trip) => {
    setSelectedTrip(trip);
  };

  const handleSubmitApplication = (app: Application) => {
    setApplications((prev) => [...prev, app]);
    alert("Prijava poslana!");
    setSelectedTrip(null);
  };

  return (
      <main className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Izleti s novim ljudima 🌍</h1>
        <TripList trips={trips} onSelect={handleSelectTrip} />
        <TripForm trip={selectedTrip} onSubmit={handleSubmitApplication} />
      </main>
  );
}
