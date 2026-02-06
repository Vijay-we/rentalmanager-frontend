import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedListings from "@/components/FeaturedListings";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        <Hero />

        {/* NEW SECTION ADDED BELOW HERO */}
        <FeaturedListings />
      </main>
    </div>
  );
}
