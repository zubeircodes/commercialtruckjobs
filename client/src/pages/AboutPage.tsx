import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { Truck, Target, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us - Commercial Truck Jobs</title>
        <meta name="description" content="Learn about Commercial Truck Jobs - connecting professional CDL drivers with top trucking companies since 2020." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <section className="py-16 bg-muted/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-5xl font-bold mb-6 text-center">About Commercial Truck Jobs</h1>
              <p className="text-xl text-muted-foreground text-center max-w-3xl mx-auto">
                We're dedicated to connecting professional CDL drivers with rewarding career opportunities across the United States.
              </p>
            </div>
          </section>

          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Truck className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                  <p className="text-muted-foreground">
                    Connect drivers with opportunities that match their skills and lifestyle preferences.
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To be the most trusted job board in the trucking industry.
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Our Community</h3>
                  <p className="text-muted-foreground">
                    Serving over 10,000 drivers and 200+ trucking companies nationwide.
                  </p>
                </div>

                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Our Commitment</h3>
                  <p className="text-muted-foreground">
                    Only verified jobs from legitimate companies. No scams, ever.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-muted/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold mb-8 text-center">Our Story</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Founded in 2020 by former truck drivers and logistics professionals, Commercial Truck Jobs was created to solve a real problem in the trucking industry: connecting qualified drivers with quality employers.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We understand the challenges drivers face in finding positions that offer competitive pay, good home time, and modern equipment. That's why we personally verify every job posting and work only with reputable carriers.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we're proud to serve thousands of drivers and hundreds of trucking companies across all 50 states, making it easier than ever to find the perfect match.
                </p>
              </div>
            </div>
          </section>

          <section className="py-16" id="contact">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
                <p className="text-xl text-muted-foreground">
                  Have questions? We're here to help. Send us a message and we'll respond within 24 hours.
                </p>
              </div>

              <div className="bg-card p-8 rounded-lg border border-card-border">
                <ContactForm />
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
