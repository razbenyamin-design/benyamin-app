"use client";

import { useState } from "react";

const FAMILY = ["ABA","IMA","Gal","Neve","Raz","Ron","Noy","Gil","Oz"];

const HOUSEHOLDS = {
  Israel: {
    cars: ["Mazda 3","Mazda 2","Chevy"],
  },
  "New York": {
    cars: ["Honda Pilot"],
  },
};

export default function Home() {
  const [house, setHouse] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(
    typeof window !== "undefined" ? localStorage.getItem("name") : null
  );

  if (!name) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-100">
        <h1 className="text-2xl font-bold">The Benyamin App</h1>
        <select
          className="p-2 rounded"
          onChange={(e) => {
            localStorage.setItem("name", e.target.value);
            setName(e.target.value);
          }}
        >
          <option>Select your name</option>
          {FAMILY.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </div>
    );
  }

  if (!house) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-100">
        <h1 className="text-3xl font-bold">The Benyamin App</h1>
        {Object.keys(HOUSEHOLDS).map((h) => (
          <button
            key={h}
            onClick={() => setHouse(h)}
            className="w-64 p-6 text-xl rounded bg-white shadow"
          >
            {h}
          </button>
        ))}
      </div>
    );
  }

  return <Household house={house} back={() => setHouse(null)} />;
}

function Household({ house, back }: { house: string; back: () => void }) {
  const data = HOUSEHOLDS[house as keyof typeof HOUSEHOLDS];

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <button onClick={back} className="mb-4 underline">
        Back
      </button>
      <h2 className="text-2xl font-bold mb-4">{house}</h2>

      <details className="mb-4 bg-white p-4 rounded shadow">
        <summary className="font-semibold">Cars</summary>
        <div className="mt-2 space-y-2">
          {data.cars.map((car) => (
            <div key={car} className="p-3 border rounded">
              <div className="font-medium">{car}</div>
              <div className="flex gap-2 mt-2 flex-wrap">
                <button className="px-2 py-1 border rounded">I have it</button>
                <button className="px-2 py-1 border rounded">Parked at home</button>
                <button className="px-2 py-1 border rounded">Unknown</button>
                <button className="px-2 py-1 bg-slate-200 rounded">
                  Open Tile
                </button>
              </div>
            </div>
          ))}
        </div>
      </details>

      <details className="mb-4 bg-white p-4 rounded shadow">
        <summary className="font-semibold">Flights</summary>
        <p className="text-sm text-slate-500 mt-2">
          Flights will appear here.
        </p>
      </details>

      <details className="mb-4 bg-white p-4 rounded shadow">
        <summary className="font-semibold">Events</summary>
        <p className="text-sm text-slate-500 mt-2">
          Events will appear here.
        </p>
      </details>

      <details className="bg-white p-4 rounded shadow">
        <summary className="font-semibold">Country Status</summary>
        <ul className="mt-2 text-sm">
          {FAMILY.map((f) => (
            <li key={f}>{f}: unknown</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
