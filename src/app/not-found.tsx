import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <Container className="py-20">
      <div className="text-center max-w-lg mx-auto">
        <h1 className="font-heading text-8xl sm:text-9xl font-bold text-neutral-800 mb-4">404</h1>
        <h2 className="font-heading text-2xl font-bold uppercase mb-3">Page Not Found</h2>
        <p className="text-neutral-500 text-sm mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="accent" className="gap-2">
              Back to Home <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/shop">
            <Button variant="outline">Shop All</Button>
          </Link>
        </div>
      </div>
    </Container>
  );
}
