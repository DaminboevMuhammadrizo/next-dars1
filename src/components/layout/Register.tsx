"use client"

import { districts, regions } from "@/store/data";
import { useState } from "react";


function Register() {
   const [label, setLabel] = useState('');


  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLabel = e.target.options[e.target.selectedIndex].value;
    setLabel(selectedLabel);
  };


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form className="bg-white p-8 rounded-lg shadow-lg w-80 space-y-4">
        <input
          type="text"
          placeholder="Ism"
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Familiya"
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          defaultValue=""
          onChange={handleChange}
        >
          <option value="" disabled>
            Viloyatni tanlang
          </option>
          {regions.map((el) => (
            <option key={el.label} value={el.value}>
              {el.label}
            </option>
          ))}
        </select>

        <select
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          defaultValue=""
          >
            <option value="" disabled>Tumani tanlang</option>
            {(districts[label] ?? []).map((el) => (
              <option key={el.label} value={el.value}> {el.label}</option>
))}

        </select>


        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
