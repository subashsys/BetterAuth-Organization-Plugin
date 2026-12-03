export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-5xl animate-pulse px-4 py-8 sm:px-6">
      <div className="space-y-2">
        <div className="h-8 w-56 rounded-md bg-gray-200" />
        <div className="h-4 w-32 rounded-md bg-gray-200" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="h-5 w-24 rounded-md bg-gray-200" />
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-28 rounded-lg border border-gray-200 bg-white p-4"
            >
              <div className="flex items-center gap-3">
                <div className="size-6 rounded-full bg-gray-200" />
                <div className="h-4 w-32 rounded-md bg-gray-200" />
              </div>
              <div className="mt-4 h-4 w-full rounded-md bg-gray-200" />
              <div className="mt-2 h-4 w-2/3 rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="h-64 rounded-lg border border-gray-200 bg-white p-4">
            <div className="h-5 w-24 rounded-md bg-gray-200" />
            <div className="mt-4 h-24 w-full rounded-md bg-gray-200" />
            <div className="mt-4 h-9 w-28 rounded-md bg-gray-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
