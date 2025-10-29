import PreferencesForm from "@/components/preferences-form";
import MovieCarousel from "@/components/movie-carousel";
import { getRecommendationsAction } from "@/lib/actions";
import { getMovies } from "@/lib/data";

export default async function ProfilePage({ searchParams }: { searchParams: { preferences?: string } }) {
  const preferences = searchParams.preferences || "";
  
  const formData = new FormData();
  if (preferences) {
    formData.append("preferences", preferences);
  }

  const initialState = { message: null, errors: {} };
  
  // This feels a bit like a hack, but it allows us to get recommendations on initial load if query params exist.
  // In a real app, this would likely be handled differently (e.g., in a client component with useEffect).
  const recommendationsState = preferences ? await getRecommendationsAction(initialState, formData) : initialState;
  const recommendedMovies = recommendationsState?.movies ?? [];

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-headline">Find Your Perfect Movie</h1>
          <p className="text-lg text-muted-foreground">
            Describe what you're in the mood for, and our AI will find movies you'll love.
            Try things like "a mind-bending sci-fi movie like Inception" or "a funny romantic comedy from the 90s".
          </p>
        </div>
        
        <PreferencesForm />
        
        {recommendedMovies.length > 0 && (
          <div className="mt-16">
            <MovieCarousel title={recommendationsState?.message || "Your Recommendations"} movies={recommendedMovies} />
          </div>
        )}

        <div className="mt-16">
          <MovieCarousel title="Explore Popular Movies" movies={getMovies().slice(0,12)} />
        </div>
      </div>
    </div>
  );
}
