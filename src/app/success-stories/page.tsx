'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    quote: "We found each other on N-Shaadi and instantly connected. After a few months of getting to know each other, we knew we were meant to be together. Thank you N-Shaadi!",
    couple: "Rahul & Priya",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af",
    marriageDate: "December 2024"
  },
  {
    id: 2,
    quote: "What started as a simple message turned into the most beautiful relationship. We're grateful to N-Shaadi for bringing us together.",
    couple: "Amit & Neha",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1529634597503-139d3726fed5",
    marriageDate: "March 2025"
  },
  // Add more testimonials
];

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Success Stories</h2>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Real couples who found their perfect match on N-Shaadi
          </p>
        </div>

        <motion.div 
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="flex flex-col overflow-hidden rounded-lg bg-white shadow transition-shadow hover:shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="aspect-h-2 aspect-w-3 relative">
                <img
                  src={testimonial.image}
                  alt={testimonial.couple}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-lg font-semibold text-white">{testimonial.couple}</p>
                  <p className="mt-1 text-sm text-gray-300">
                    {testimonial.location} • Married {testimonial.marriageDate}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between bg-white p-6">
                <div className="flex-1">
                  <p className="text-base text-gray-600">"{testimonial.quote}"</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Share Your Story Section */}
        <div className="mt-24">
          <div className="relative isolate overflow-hidden bg-rose-600 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white">
              Share Your Success Story
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-rose-100">
              Found your soulmate on N-Shaadi? We'd love to hear your story and share it with our community.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button
                type="button"
                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-rose-600 shadow-sm hover:bg-rose-50"
              >
                Share Your Story
              </button>
            </div>
            <svg
              viewBox="0 0 1024 1024"
              className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
              aria-hidden="true"
            >
              <circle cx={512} cy={512} r={512} fill="url(#gradient)" fillOpacity="0.7" />
              <defs>
                <radialGradient id="gradient">
                  <stop stopColor="#FF8FB1" />
                  <stop offset={1} stopColor="#FF1361" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="mt-24">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
            <div className="mx-auto flex max-w-xs flex-col gap-y-4">
              <dt className="text-base leading-7 text-gray-600">Happy Couples</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">500,000+</dd>
            </div>
            <div className="mx-auto flex max-w-xs flex-col gap-y-4">
              <dt className="text-base leading-7 text-gray-600">Success Rate</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">92%</dd>
            </div>
            <div className="mx-auto flex max-w-xs flex-col gap-y-4">
              <dt className="text-base leading-7 text-gray-600">Cities Covered</dt>
              <dd className="order-first text-3xl font-semibold tracking-tight text-gray-900">1,000+</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}