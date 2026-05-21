import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-[#141414] min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <p className="text-[#E50914] text-8xl font-black mb-4">404</p>
      <h1 className="text-white text-2xl font-bold mb-3">Page Not Found</h1>
      <p className="text-gray-500 text-sm mb-8 max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 bg-[#E50914] text-white font-semibold rounded-lg hover:bg-[#f40612] transition-colors text-sm"
      >
        Go Home
      </Link>
    </div>
  );
}
