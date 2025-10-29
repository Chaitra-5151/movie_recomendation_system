import Hero from "@/components/hero";
import MovieCarousel from "@/components/movie-carousel";
import { getMovies } from "@/lib/data";

export default function Home() {
  const allMovies = getMovies();
  const trendingMovies = [...allMovies].sort((a, b) => b.rating - a.rating).slice(0, 10);
  const classicMovies = allMovies.filter(movie => movie.releaseYear < 2000).slice(0, 10);
  const newReleases = allMovies.filter(movie => movie.releaseYear > 2020).slice(0, 10);


  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <Hero />
      <div className="container mx-auto px-4 md:px-6 space-y-12">
        <MovieCarousel title="Trending Now" movies={trendingMovies} />
        <MovieCarousel title="New Releases" movies={newReleases} />
        <MovieCarousel title="All-Time Classics" movies={classicMovies} />
      </div>
    </div>
  );
}
