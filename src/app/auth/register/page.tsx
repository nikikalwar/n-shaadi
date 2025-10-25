import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Create Your Account
          </h2>
          <p className="mt-2 text-lg leading-8 text-gray-600">
            Join our community and start your journey to find your perfect match
          </p>
        </div>
        <div className="mt-16">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}