import ProfileCard from '@/components/profile/ProfileCard';

const mockProfiles = [
  {
    id: '1',
    name: 'Priya Sharma',
    age: 26,
    location: 'Mumbai, India',
    occupation: 'Software Engineer',
    education: 'M.Tech in Computer Science',
    religion: 'Hindu',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
    matchPercentage: 95,
    isOnline: true,
  },
  {
    id: '2',
    name: 'Rahul Patel',
    age: 28,
    location: 'Bangalore, India',
    occupation: 'Business Analyst',
    education: 'MBA in Finance',
    religion: 'Hindu',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
    matchPercentage: 88,
    lastActive: '2 hours ago',
  },
  {
    id: '3',
    name: 'Sarah Khan',
    age: 25,
    location: 'Delhi, India',
    occupation: 'Doctor',
    education: 'MBBS, MD',
    religion: 'Muslim',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
    matchPercentage: 85,
    isOnline: true,
  },
  // Add more mock profiles as needed
];

export default function MatchesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Your Matches
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-500">
            We've found these profiles that match your preferences perfectly
          </p>
        </div>

        <div className="mt-12">
          {/* Featured Matches */}
          <div className="mb-12">
            <h2 className="mb-6 text-xl font-semibold text-gray-900">Featured Matches</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {mockProfiles.slice(0, 3).map((profile) => (
                <ProfileCard key={profile.id} profile={profile} variant="detailed" />
              ))}
            </div>
          </div>

          {/* New Matches */}
          <div>
            <h2 className="mb-6 text-xl font-semibold text-gray-900">New Matches</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {mockProfiles.map((profile) => (
                <ProfileCard key={profile.id} profile={profile} />
              ))}
            </div>
          </div>
        </div>

        {/* Premium Features Banner */}
        <div className="mt-16 rounded-lg bg-gradient-to-r from-rose-500 to-rose-600 px-6 py-8 sm:px-10">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Unlock Premium Features
              </h3>
              <p className="mt-2 max-w-xl text-rose-100">
                Get access to advanced filters, unlimited messaging, and see who liked your profile
              </p>
            </div>
            <button className="whitespace-nowrap rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 shadow hover:bg-rose-50">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}