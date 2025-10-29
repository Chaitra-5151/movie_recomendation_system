import { notFound } from "next/navigation";
import Image from "next/image";
import { getMovieById, getMoviesByGenre } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Clapperboard, Calendar, User } from "lucide-react";
import MovieCarousel from "@/components/movie-carousel";
import { summarizeMovieReviews } from "@/ai/flows/summarize-movie-reviews";

export default async function MovieDetailPage({ params }: { params: { id: string } }) {
  const movie = getMovieById(params.id);

  if (!movie) {
    notFound();
  }

  const posterImage = PlaceHolderImages.find((img) => img.id === movie.imageId);
  const similarMovies = movie.genres.length > 0
    ? getMoviesByGenre(movie.genres[0]).filter(m => m.id !== movie.id)
    : [];

  const reviewTexts = movie.reviews.map(r => r.text);
  let reviewSummary = "No reviews available to summarize.";
  if (reviewTexts.length > 0) {
    try {
      const summaryResult = await summarizeMovieReviews({
        movieTitle: movie.title,
        reviews: reviewTexts,
      });
      reviewSummary = summaryResult.summary;
    } catch(error) {
      console.error("Failed to summarize reviews:", error);
      reviewSummary = "Could not generate summary at this time.";
    }
  }


  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[40vh] md:h-[50vh] w-full">
        {posterImage && (
          <Image
            src={posterImage.imageUrl}
            alt={`Backdrop for ${movie.title}`}
            fill
            className="object-cover object-top"
            data-ai-hint={posterImage.imageHint + ' scene'}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Movie Details */}
      <div className="container mx-auto px-4 md:px-6 -mt-24 md:-mt-32 z-10">
        <div className="md:flex gap-8">
          <div className="w-full md:w-1/3 lg:w-1/4">
            <div className="aspect-[2/3] relative rounded-lg overflow-hidden shadow-2xl">
              {posterImage && (
                <Image
                  src={posterImage.imageUrl}
                  alt={`Poster for ${movie.title}`}
                  fill
                  className="object-cover"
                  data-ai-hint={posterImage.imageHint}
                />
              )}
            </div>
          </div>
          <div className="w-full md:w-2/3 lg:w-3/4 pt-6 md:pt-16">
            <h1 className="text-3xl md:text-5xl font-bold font-headline">{movie.title}</h1>
            <div className="flex items-center gap-4 text-muted-foreground mt-2 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{movie.releaseYear}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clapperboard className="h-4 w-4" />
                <span>{movie.genres.join(", ")}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-accent fill-current" />
                <span className="font-bold text-foreground">{movie.rating.toFixed(1)}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres.map((genre) => (
                <Badge key={genre} variant="secondary">{genre}</Badge>
              ))}
            </div>
            <p className="text-base md:text-lg text-foreground/80 max-w-3xl">{movie.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mt-12">
          {/* Left Column: Cast & Director */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader><CardTitle>AI Review Summary</CardTitle></CardHeader>
              <CardContent>
                <p className="text-muted-foreground italic">{reviewSummary}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Trailer</CardTitle></CardHeader>
              <CardContent>
                <div className="aspect-video">
                  <iframe
                    src={movie.trailerUrl}
                    title={`Trailer for ${movie.title}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full rounded-md"
                  ></iframe>
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Right Column: Details */}
          <div className="space-y-8">
            <Card>
              <CardHeader><CardTitle>Cast</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {movie.cast.map((member) => {
                    const avatarImage = PlaceHolderImages.find((img) => img.id === member.avatarId);
                    return (
                      <li key={member.name} className="flex items-center gap-4">
                        <Avatar>
                          {avatarImage && (
                            <AvatarImage src={avatarImage.imageUrl} alt={member.name} data-ai-hint={avatarImage.imageHint} />
                          )}
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{member.name}</p>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Director</CardTitle></CardHeader>
              <CardContent className="flex items-center gap-4">
                 <Avatar>
                    <AvatarFallback><User /></AvatarFallback>
                  </Avatar>
                  <p className="font-semibold">{movie.director}</p>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Similar Movies */}
        <div className="mt-12 mb-16">
          <MovieCarousel title="Similar Movies" movies={similarMovies} />
        </div>
      </div>
    </div>
  );
}
