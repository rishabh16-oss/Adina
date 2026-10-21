import Link from "next/link";
import { Sun, ArrowLeft, Home, Calculator } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl solar-gradient flex items-center justify-center text-white mx-auto shadow-xl">
          <Sun className="w-10 h-10 stroke-[2.5]" />
        </div>
        <div className="space-y-2">
          <div className="text-6xl font-black text-amber-400">404</div>
          <h1 className="text-2xl font-bold">Solar Beam Not Found</h1>
          <p className="text-sm text-slate-400">
            The page you are looking for doesn&apos;t exist or has moved to a new URL.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Link
            href="/"
            className="solar-gradient text-white font-bold py-3 px-5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            href="/solar-calculator"
            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-5 rounded-xl text-sm flex items-center justify-center gap-2 border border-slate-700"
          >
            <Calculator className="w-4 h-4 text-amber-400" />
            <span>Solar Calculator</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
