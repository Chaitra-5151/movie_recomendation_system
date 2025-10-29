"use client";

import { useFormState, useFormStatus } from "react-dom";
import { getRecommendationsAction, RecommendationState } from "@/lib/actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? "Analyzing..." : "Find Movies"}
    </Button>
  );
}

export default function PreferencesForm() {
  const initialState: RecommendationState = { message: null, errors: {} };
  const [state, dispatch] = useFormState(getRecommendationsAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (state.message && state.movies) {
      if (state.movies.length > 0) {
        toast({
          title: "Success!",
          description: state.message,
        });
        // We use the router to add the preferences to the URL
        // so we can show the results on the server-rendered page.
        const formData = new FormData(formRef.current!);
        const preferences = formData.get('preferences') as string;
        router.push(`/profile?preferences=${encodeURIComponent(preferences)}`);
      } else {
        toast({
          variant: "destructive",
          title: "No Matches Found",
          description: state.message,
        });
      }
    } else if (state.message) {
         toast({
          variant: "destructive",
          title: "Error",
          description: state.message,
        });
    }
  }, [state, toast, router]);

  return (
    <form ref={formRef} action={dispatch} className="space-y-4">
      <div className="grid w-full gap-2">
        <Textarea
          id="preferences"
          name="preferences"
          placeholder="e.g., a funny sci-fi movie with a strong female lead..."
          className="min-h-[120px] text-base"
          aria-describedby="preferences-error"
        />
        {state.errors?.preferences && (
          <p id="preferences-error" className="text-sm font-medium text-destructive">
            {state.errors.preferences[0]}
          </p>
        )}
      </div>
      <div className="flex justify-end">
        <SubmitButton />
      </div>
    </form>
  );
}
