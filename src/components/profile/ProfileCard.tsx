'use client';

import { motion } from 'framer-motion';
import { HeartIcon, ChatBubbleLeftIcon, StarIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { useState } from 'react';
import toast from 'react-hot-toast';

interface ProfileCardProps {
  profile: {
    id: string;
    name: string;
    age: number;
    location: string;
    occupation: string;
    education: string;
    religion: string;
    imageUrl: string;
    matchPercentage?: number;
    isOnline?: boolean;
    lastActive?: string;
  };
  variant?: 'default' | 'detailed';
}

export default function ProfileCard({ profile, variant = 'default' }: ProfileCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    toast.success(isLiked ? 'Profile removed from favorites' : 'Profile added to favorites');
  };

  const handleMessage = () => {
    toast.success('Message request sent!');
  };

  return (
    <motion.div
      className="overflow-hidden rounded-lg bg-white shadow"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative">
        {/* Profile Image */}
        <div className="aspect-w-3 aspect-h-4 relative">
          <img
            src={profile.imageUrl}
            alt={profile.name}
            className="h-full w-full object-cover"
          />
          {profile.isOnline && (
            <div className="absolute right-2 top-2 h-3 w-3 rounded-full bg-green-400 ring-2 ring-white" />
          )}
          {profile.matchPercentage && (
            <div className="absolute left-2 top-2 rounded-full bg-rose-600 px-2 py-1 text-xs font-medium text-white">
              {profile.matchPercentage}% Match
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-end space-x-2 bg-gradient-to-t from-black/60 p-4">
          <button
            onClick={handleLike}
            className="rounded-full bg-white/90 p-2 text-rose-600 transition-colors hover:bg-white"
          >
            {isLiked ? (
              <HeartIconSolid className="h-5 w-5" />
            ) : (
              <HeartIcon className="h-5 w-5" />
            )}
          </button>
          <button
            onClick={handleMessage}
            className="rounded-full bg-white/90 p-2 text-rose-600 transition-colors hover:bg-white"
          >
            <ChatBubbleLeftIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-medium text-gray-900">
              {profile.name}, {profile.age}
            </h3>
            <p className="mt-1 text-sm text-gray-500">{profile.location}</p>
          </div>
          {variant === 'detailed' && (
            <div className="flex items-center text-yellow-400">
              <StarIcon className="h-5 w-5 fill-current" />
              <span className="ml-1 text-sm font-medium">4.5</span>
            </div>
          )}
        </div>

        <dl className="mt-4 space-y-2 text-sm text-gray-500">
          <div>
            <dt className="inline font-medium text-gray-900">Religion: </dt>
            <dd className="inline">{profile.religion}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-gray-900">Occupation: </dt>
            <dd className="inline">{profile.occupation}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-gray-900">Education: </dt>
            <dd className="inline">{profile.education}</dd>
          </div>
        </dl>

        {variant === 'detailed' && (
          <>
            <div className="mt-4 border-t border-gray-200 pt-4">
              <h4 className="text-sm font-medium text-gray-900">Basic Details</h4>
              <div className="mt-2 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Height</p>
                  <p className="font-medium">5'8"</p>
                </div>
                <div>
                  <p className="text-gray-500">Marital Status</p>
                  <p className="font-medium">Never Married</p>
                </div>
                <div>
                  <p className="text-gray-500">Mother Tongue</p>
                  <p className="font-medium">Hindi</p>
                </div>
                <div>
                  <p className="text-gray-500">Diet</p>
                  <p className="font-medium">Vegetarian</p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-between space-x-4">
              <button className="flex-1 rounded-md bg-rose-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600">
                Connect Now
              </button>
              <button className="flex-1 rounded-md bg-white px-3 py-2 text-sm font-semibold text-rose-600 shadow-sm ring-1 ring-inset ring-rose-200 hover:bg-rose-50">
                View Full Profile
              </button>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}