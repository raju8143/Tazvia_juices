import Image from "next/image";
import Link from "next/link";
import Testimonials from "@/components/Testimonials";

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-tazvia-mango/30 py-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border border-black/10 dark:border-white/10 bg-white/90">
              <Image
                src="/images/Tazvia_Logo.png"
                alt="Tazvia Logo"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#3B7A24] font-bold mb-3">Reviews</p>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">All Customer Testimonials</h1>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#3B7A24] bg-white/90 px-6 py-3 text-sm font-semibold text-[#3B7A24] transition hover:bg-[#3B7A24] hover:text-white"
          >
            Back to Home
          </Link>
        </div>

        <p className="max-w-2xl mt-4 text-lg opacity-70 mb-10">
          Browse verified reviews, add your own feedback, and see what our customers love about Tazvia juices.
        </p>

        <Testimonials />
      </div>
    </main>
  );
}
