import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import { blogArticles } from '@shared/mockData';

export default function BlogPage() {
  return (
    <>
      <Helmet>
        <title>Blog - Trucking Industry Insights & Career Advice</title>
        <meta name="description" content="Expert advice, industry insights, and career guidance for truck drivers. Learn about CDL training, salary expectations, and career paths." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <section className="py-16 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-5xl font-bold mb-4">Trucking Industry Blog</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Expert advice and industry insights to help you succeed in your trucking career.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {blogArticles.map((article) => (
                  <BlogCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
