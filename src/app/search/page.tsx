'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type Profile = {
  id: number;
  name: string;
  age: number;
  location: string;
  religion: string;
  occupation: string;
  education: string;
  imageUrl: string;
};

// Mock data for demonstration
const mockProfiles: Profile[] = [
  {
    id: 1,
    name: 'John Doe',
    age: 28,
    location: 'Mumbai, India',
    religion: 'Hindu',
    occupation: 'Software Engineer',
    education: 'Masters in Computer Science',
    imageUrl: 'https://placekitten.com/300/300', // Placeholder image
  },
  // Add more mock profiles as needed
];

export default function SearchPage() {
  const [filters, setFilters] = useState({
    ageMin: '',
    ageMax: '',
    religion: '',
    location: '',
  });

  const [profiles] = useState<Profile[]>(mockProfiles);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Filters sidebar */}
          <motion.aside 
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="sticky top-6 space-y-6 rounded-lg bg-white p-6 shadow">
              <h2 className="text-lg font-medium text-gray-900">Search Filters</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Age Range</label>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.ageMin}
                      onChange={(e) => setFilters({ ...filters, ageMin: e.target.value })}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-rose-500 focus:ring-rose-500 sm:text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.ageMax}
                      onChange={(e) => setFilters({ ...filters, ageMax: e.target.value })}
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-rose-500 focus:ring-rose-500 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Religion</label>
                  <select
                    value={filters.religion}
                    onChange={(e) => setFilters({ ...filters, religion: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-rose-500 focus:ring-rose-500 sm:text-sm"
                  >
                    <option value="">All Religions</option>
                    <option value="hindu">Hindu</option>
                    <option value="muslim">Muslim</option>
                    <option value="christian">Christian</option>
                    <option value="sikh">Sikh</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <input
                    type="text"
                    placeholder="Enter city or state"
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-rose-500 focus:ring-rose-500 sm:text-sm"
                  />
                </div>

                <button
                  type="button"
                  className="w-full rounded-md bg-rose-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.aside>

          {/* Search results */}
          <main className="mt-8 lg:col-span-9 lg:mt-0">
            <motion.div 
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {profiles.map((profile) => (
                <motion.div
                  key={profile.id}
                  className="overflow-hidden rounded-lg bg-white shadow transition-shadow hover:shadow-lg"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="aspect-w-3 aspect-h-4">
                    {/* Replace with actual profile image */}
                    <div className="h-48 w-full bg-gray-200" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-medium text-gray-900">{profile.name}</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {profile.age} years • {profile.location}
                    </p>
                    <div className="mt-2 space-y-1">
                      <p className="text-sm text-gray-500">{profile.religion}</p>
                      <p className="text-sm text-gray-500">{profile.occupation}</p>
                      <p className="text-sm text-gray-500">{profile.education}</p>
                    </div>
                    <div className="mt-4">
                      <button
                        type="button"
                        className="w-full rounded-md bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-100"
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}