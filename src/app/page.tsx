"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Star } from "lucide-react";

// ===== Tipovi =====
export type Trip = {
  id: number;
  title: string;
  date: string; // npr. "22.09."
  price: number;
  style: string; // npr. "Planinarenje"
  rating: number; // 1–5
};

export type Application = {
  tripId: number;
  motivation: string;
  experience: string;
  gear: string;
  status: "Čeka" | "Prihvaćen" | "Odbijen" | "Čekanje";
};

// ===== Dummy podaci =====
const tripsSeed: Trip[] = [
  { id: 1, title: "Plitvička jezera", date: "22.09.", price: 250, style: "Planinarenje", rating: 4.7 },
  { id: 2, title: "Velebit vikend", date: "12.09.", price: 400, style: "Planinarenje", rating: 4.9 },
];

export default function App() {
  const [tab, setTab] = useState<string>("home");
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);

  const trips = tripsSeed; // u praksi dohvat s API-ja

  const handleApply = (
      tripId: number,
      formData: Pick<Application, "motivation" | "experience" | "gear">
  ) => {
    setApplications((prev) => [
      ...prev,
      { tripId, ...formData, status: "Čeka" },
    ]);
    setTab("dashboard");
  };

  return (
      <div className="p-6 max-w-5xl mx-auto space-y-4">
        <Tabs value={tab} onValueChange={(v) => setTab(v)}>
          <TabsList className="mb-6">
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="detail">Detalji</TabsTrigger>
            <TabsTrigger value="apply">Prijava</TabsTrigger>
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="review">Recenzija</TabsTrigger>
          </TabsList>

          {/* Home */}
          <TabsContent value="home" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trips.map((trip) => (
                <Card
                    key={trip.id}
                    className="cursor-pointer hover:shadow-md transition"
                    onClick={() => {
                      setSelectedTrip(trip);
                      setTab("detail");
                    }}
                >
                  <CardContent className="p-4 space-y-1">
                    <h2 className="text-xl font-bold">{trip.title}</h2>
                    <p>
                      {trip.date} • {trip.style}
                    </p>
                    <p className="font-semibold">{trip.price} HRK</p>
                    <p className="flex items-center gap-1">
                      Ocjena: {trip.rating}
                      <Star size={14} />
                    </p>
                  </CardContent>
                </Card>
            ))}
          </TabsContent>

          {/* Trip Detail */}
          <TabsContent value="detail">
            {selectedTrip ? (
                <div className="space-y-4">
                  <h1 className="text-2xl font-bold">{selectedTrip.title}</h1>
                  <p>Datum: {selectedTrip.date}</p>
                  <p>Stil: {selectedTrip.style}</p>
                  <p className="font-semibold">Cijena: {selectedTrip.price} HRK</p>
                  <p>
                    Opis: Prekrasna ruta kroz prirodu, uključuje vođenje i prijevoz.
                  </p>
                  <Button onClick={() => setTab("apply")}>Prijavi se</Button>
                </div>
            ) : (
                <p>Odaberi izlet s Home ekrana.</p>
            )}
          </TabsContent>

          {/* Apply */}
          <TabsContent value="apply">
            {selectedTrip ? (
                <ApplyForm
                    trip={selectedTrip}
                    onSubmit={(tripId, data) => handleApply(tripId, data)}
                />
            ) : (
                <p>Odaberi izlet prvo.</p>
            )}
          </TabsContent>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-3">
            <h2 className="text-xl font-bold">Prijave na izlete</h2>
            {applications.length === 0 ? (
                <p>Nema prijava.</p>
            ) : (
                <table className="w-full border text-sm">
                  <thead>
                  <tr className="bg-gray-100">
                    <th className="p-2 text-left">Izlet</th>
                    <th className="p-2 text-left">Iskustvo</th>
                    <th className="p-2 text-left">Oprema</th>
                    <th className="p-2 text-left">Motivacija</th>
                    <th className="p-2 text-left">Status</th>
                  </tr>
                  </thead>
                  <tbody>
                  {applications.map((a, idx) => (
                      <tr key={idx} className="border-t">
                        <td className="p-2">
                          {trips.find((t) => t.id === a.tripId)?.title ?? "—"}
                        </td>
                        <td className="p-2">{a.experience}</td>
                        <td className="p-2">{a.gear}</td>
                        <td className="p-2">{a.motivation}</td>
                        <td className="p-2">{a.status}</td>
                      </tr>
                  ))}
                  </tbody>
                </table>
            )}
          </TabsContent>

          {/* Review */}
          <TabsContent value="review">
            <h2 className="text-xl font-bold mb-4">Ostavi recenziju</h2>
            <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Hvala na recenziji (demo)");
                }}
            >
              <label className="block text-sm">Ocjena organizatora</label>
              <Input placeholder="1–5" />
              <Textarea placeholder="Tvoj osvrt na organizatora" />
              <label className="block text-sm">Ocjena izleta</label>
              <Input placeholder="1–5" />
              <Textarea placeholder="Tvoj osvrt na izlet" />
              <Button type="submit">Pošalji</Button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
  );
}

// ===== Komponente =====

type ApplyFormProps = {
  trip: Trip;
  onSubmit: (
      tripId: number,
      data: Pick<Application, "motivation" | "experience" | "gear">
  ) => void;
};

function ApplyForm({ trip, onSubmit }: ApplyFormProps) {
  const [form, setForm] = useState<
      Pick<Application, "motivation" | "experience" | "gear">
  >({ motivation: "", experience: "", gear: "" });

  return (
      <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(trip.id, form);
          }}
      >
        <h2 className="text-xl font-bold">Prijava na {trip.title}</h2>
        <Input
            placeholder="Iskustvo (npr. često planinarim)"
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
        />
        <Input
            placeholder="Oprema (npr. gojzerice, kabanica)"
            value={form.gear}
            onChange={(e) => setForm({ ...form, gear: e.target.value })}
        />
        <Textarea
            placeholder="Motivacija (max 300 znakova)"
            value={form.motivation}
            onChange={(e) => setForm({ ...form, motivation: e.target.value })}
        />
        <Button type="submit">Pošalji prijavu</Button>
      </form>
  );
}
