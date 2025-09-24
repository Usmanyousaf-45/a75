// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-yellow-50 min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold text-yellow-700">Helping Hands</h1>
      <p className="mt-4 max-w-lg text-gray-700">
        Join us in making a difference. Together we can fight poverty and bring hope to those in need.
      </p>
      <a href="/donate" className="mt-6 px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700">
        Donate Now
      </a>
    </main>
  );
}
