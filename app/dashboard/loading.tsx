export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-5xl animate-pulse px-4 py-8 sm:px-6">
      <div className="space-y-2">
        <div className="h-8 w-48 rounded-md bg-gray-200" />
        <div className="h-4 w-72 rounded-md bg-gray-200" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="h-24 rounded-lg border border-gray-200 bg-white p-5"
          >
            <div className="h-full w-full rounded-md bg-gray-200" />
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-3">
        <div className="h-5 w-44 rounded-md bg-gray-200" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-32 rounded-lg border border-gray-200 bg-white"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
