import { Link } from 'wouter';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found - Commercial Truck Jobs</title>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex items-center justify-center bg-muted/30">
          <div className="text-center px-4 py-16">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 mb-8">
              <MapPin className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-6xl font-bold mb-4">404</h1>
            <h2 className="text-3xl font-bold mb-4">This Route Isn't On The Map</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-md mx-auto">
              Looks like you've taken a wrong turn. Let's get you back on track.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg">Back to Home</Button>
              </Link>
              <Link href="/jobs">
                <Button size="lg" variant="outline">Browse Jobs</Button>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
