import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Movie } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Star } from "lucide-react";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === movie.imageId);

  return (
    <Link href={`/movies/${movie.id}`} className="block group">
      <Card className="overflow-hidden h-full transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:shadow-accent/20 group-hover:border-accent/50 group-hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative">
            {image && (
              <Image
                src={image.imageUrl}
                alt={`Poster for ${movie.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={image.imageHint}
              />
            )}
            <div className="absolute top-2 right-2">
              <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                <Star className="h-3 w-3 mr-1 text-accent" fill="currentColor" />
                {movie.rating.toFixed(1)}
              </Badge>
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-base truncate text-foreground">{movie.title}</h3>
            <p className="text-sm text-muted-foreground">{movie.releaseYear}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
