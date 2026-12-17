import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import { SITE } from '../data/site';

const SECTIONS = [
  ['1. Introduction', 'Welcome to www.grexotix.com (the “Site”), operated by Grexotix Edutech LLP (“we”, “us”, “our”). By accessing this Site or enrolling in our services, courses, or training, you agree to these Terms & Conditions.'],
  ['2. Eligibility', 'You must be at least 18 years old to enter agreements independently for our services. Minors require parental or institutional consent.'],
  ['3. Services, Courses & Payment', 'We provide IT services, consulting, digital marketing, and training programs. Specific payment schedules, refund terms, and rescheduling policies apply per signed proposal or registration.'],
  ['4. User Obligations', 'You agree to provide accurate information when submitting enquiries or registrations and not to misuse the Site, APIs, or Services.'],
  ['5. Intellectual Property', 'All materials on this Site — including branding, course content, graphics, and code — are owned by or licensed to Grexotix Edutech LLP and may not be redistributed without permission.'],
  ['6. Data Protection & Privacy', 'We process personal information in accordance with our Privacy Policy.'],
  ['7. Limitation of Liability', 'We are not liable for indirect or consequential damages. Total liability shall not exceed the amount paid for the specific service.'],
  ['8. Disclaimer', 'Educational and consulting services are provided as-is. While we focus on practical readiness, no specific employment or freelance income guarantee is made.'],
  ['9. Cancellation & Refunds', 'Course and workshop fees are non-refundable unless explicitly stated otherwise in writing. Rescheduling is subject to batch availability.'],
  ['10. Modifications', 'We may revise these Terms & Conditions periodically. Continued use of the Site constitutes acceptance of updated terms.'],
  ['11. Governing Law', 'These Terms & Conditions are governed by the laws of India, with jurisdiction in Tamil Nadu.'],
  ['12. Contact', `${SITE.legalName}, ${SITE.address.full} · Email: ${SITE.emailPrimary} / ${SITE.emailSecondary} · Phone: ${SITE.phoneDisplay}.`],
];

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms & Conditions"
        description="Terms & Conditions governing use of the Grexotix Edutech LLP website, technology services, and educational programs."
        path="/terms-conditions"
      />
      <PageHero
        eyebrow="Legal"
        title="Terms of Use &"
        highlight="Conditions"
        description="Effective Date: 24 October 2024 · Grexotix Edutech LLP"
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />
      <section className="bg-transparent py-11 sm:py-14">
        <div className="gx-container max-w-3xl space-y-6">
          {SECTIONS.map(([heading, body]) => (
            <div key={heading} className="rounded-xl border border-white/15 bg-white/[0.045] p-5">
              <h2 className="text-base font-bold text-white">{heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-body">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
