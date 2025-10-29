import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "movie-8");

  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="relative z-10 flex flex-col items-center justify-end h-full text-center p-4 md:p-6 pb-16 md:pb-24">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-foreground font-headline">
          Discover Your Next Favorite Film
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-8">
          Let our AI guide you to movies you'll love. Rate films, tell us your tastes, and get personalized recommendations.
        </p>
        <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/profile">
            Find My Match
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
