"use client";

import { useState } from "react";
import { Trip, Application } from "@/types/trip";

type TripFormProps = {
    trip: Trip | null;
    onSubmit: (app: Application) => void;
};

export default function TripForm({ trip, onSubmit }: TripFormProps) {
    const [motivation, setMotivation] = useState("");

    if (!trip) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        onSubmit({
            tripId: trip.id,
            motivation,
            status: "pending",
        });

        setMotivation("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="p-4 mt-4 border rounded-lg shadow bg-gray-50"
        >
            <h3 className="text-lg font-semibold mb-2">
                Prijava za: {trip.title}
            </h3>
            <textarea
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                placeholder="Zašto želiš na izlet?"
                className="w-full p-2 border rounded mb-2"
                required
            />
            <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
                Pošalji prijavu
            </button>
        </form>
    );
}
