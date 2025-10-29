export type Movie = {
  id: string;
  title: string;
  description: string;
  releaseYear: number;
  genres: string[];
  rating: number;
  cast: CastMember[];
  director: string;
  trailerUrl: string;
  reviews: Review[];
  imageId: string;
};

export type CastMember = {
  name: string;
  role: string;
  avatarId: string;
};

export type Review = {
  author: string;
  text: string;
  rating: number;
};
