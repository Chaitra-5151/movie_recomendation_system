"use server";

import { generateInitialRecommendations } from "@/ai/flows/generate-initial-recommendations";
import { getMovieByTitle, getMovies } from "@/lib/data";
import type { Movie } from "@/lib/types";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const schema = z.object({
  preferences: z
    .string()
    .min(10, { message: "Please describe your preferences in more detail." }),
});

export type RecommendationState = {
  message?: string | null;
  errors?: {
    preferences?: string[];
  };
  movies?: Movie[];
};

export async function getRecommendationsAction(
  prevState: RecommendationState,
  formData: FormData
): Promise<RecommendationState> {
  const validatedFields = schema.safeParse({
    preferences: formData.get("preferences"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Validation failed.",
    };
  }

  try {
    const aiResult = await generateInitialRecommendations({
      userPreferences: validatedFields.data.preferences,
    });

    if (
      !aiResult.movieRecommendations ||
      aiResult.movieRecommendations.length === 0
    ) {
      return {
        message:
          "Could not find recommendations for your preferences. Try being more specific.",
        movies: [],
      };
    }

    const recommendedMovies: Movie[] = aiResult.movieRecommendations
      .map((title) => getMovieByTitle(title))
      .filter((movie): movie is Movie => movie !== undefined);

    if (recommendedMovies.length === 0) {
      const popularMovies = getMovies().slice(0, 5);
      return {
        message:
          "We couldn't match your recommendations exactly, but here are some popular movies you might like.",
        movies: popularMovies,
      };
    }

    revalidatePath("/profile");
    return {
      message: "Here are your personalized recommendations!",
      movies: recommendedMovies,
    };
  } catch (error) {
    console.error(error);
    return {
      message:
        "An error occurred while generating recommendations. Please try again later.",
      movies: [],
    };
  }
}
