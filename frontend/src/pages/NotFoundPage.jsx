import { ArrowLeft, Home } from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found (404)"
        description="The page you are looking for could not be found on grexotix.com."
        path="/404"
        noIndex
      />
      <section className="gx-section-alt py-24 sm:py-32">
        <div className="gx-container text-center">
          <p className="font-heading text-6xl font-bold text-white sm:text-8xl">
            4<span className="text-[#C8D4E6]">0</span>4
          </p>
          <h1 className="mt-4 text-2xl font-bold text-white sm:text-3xl">Page Not Found</h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-body-muted sm:text-base">
            The page you requested may have moved or no longer exists. Explore our services or head back to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="primary" size="lg">
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Button>
            <Button to="/campus-to-corporate" variant="navy" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Campus to Corporate
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
