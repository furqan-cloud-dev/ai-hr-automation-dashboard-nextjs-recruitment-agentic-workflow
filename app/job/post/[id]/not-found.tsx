export default function NotFound() {
  return (
    <div className="min-h-screen bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        {/* Visual Illustration Holder */}
        <div className="flex justify-center mb-10">
           <div className="relative w-64 h-64 bg-indigo-50 rounded-full flex items-center justify-center">
              <span className="text-9xl font-black text-indigo-600 opacity-20">404</span>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-32 h-32 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
           </div>
        </div>

        <p className="text-base font-semibold text-indigo-600">Page Data Not Available</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">Job Not Found</h1>
        <p className="mt-6 text-base leading-7 text-gray-600">
          Sorry, we couldn’t find the page or job posting you’re looking for.
        </p>
      </div>
    </div>
  );
}
