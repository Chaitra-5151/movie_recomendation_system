import Link from "next/link";
import { CineMatchLogo } from "@/components/icons";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="py-4 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <CineMatchLogo className="h-6 w-6 text-accent" />
          <span className="font-bold text-lg text-foreground">CineMatch</span>
        </Link>
        <nav className="hidden md:flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/" prefetch={false}>
              Home
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/profile" prefetch={false}>
              My Profile
            </Link>
          </Button>
        </nav>
        <Button variant="outline" className="md:hidden">
          Menu
        </Button>
      </div>
    </header>
  );
}
