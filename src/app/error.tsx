"use client";

export default function ErrorPage({ error }: { error: Error }) {
  return (
    <div className="flex items-center justify-center min-h-screen text-red-500">
      <p>⚠️ {error.message}</p>
    </div>
  );
}
