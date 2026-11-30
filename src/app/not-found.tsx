import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="mx-auto flex min-h-[70vh] max-w-[1360px] flex-col justify-center px-5 pt-28 pb-20 sm:px-8 lg:px-12"
      >
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#858585]">
          404 / NOT FOUND
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-[-0.03em] text-[#171717] sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mt-4 max-w-lg text-base text-[#525252]">
          The project or route you requested does not exist. Return to the
          portfolio overview to explore selected works.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center gap-2 bg-[#171717] px-6 py-3 text-sm font-medium text-[#F7F7F5] transition-colors hover:bg-[#2F2F2F]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Return Home</span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
