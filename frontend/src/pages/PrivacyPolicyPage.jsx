import Seo from '../components/Seo';
import PageHero from '../components/ui/PageHero';
import { SITE } from '../data/site';

const SECTIONS = [
  ['1. Introduction', 'Grexotix Edutech LLP (“we”, “us”, “our”) respects your privacy. This Privacy Policy explains how we collect, use, and protect your data when you visit www.grexotix.com or enroll in our services.'],
  ['2. Information We Collect', 'We may collect your name, contact details, organisation/institution name, enquiry details, and basic browser data when you use our site or submit forms.'],
  ['3. How We Use Your Information', 'Your data is used strictly for responding to enquiries, course and event registration, communication, updates, and support. We do not sell or trade your personal data to third parties.'],
  ['4. Data Security', 'We use encryption (HTTPS), secure servers, parameterized database storage, and restricted role-based staff access to protect your information.'],
  ['5. Data Retention', 'We retain personal data only as long as necessary for the stated purposes or as required by applicable law. You may request deletion at any time.'],
  ['6. Your Rights', `You may access, correct, or request deletion of your personal data by contacting us at ${SITE.emailSecondary} or ${SITE.emailPrimary}.`],
  ['7. Third-Party Sharing', 'We may share data only with trusted service vendors (such as hosting, email delivery, or payment services) bound by confidentiality obligations.'],
  ['8. Cookies', 'We use essential session cookies for secure administration and functional experience. You can control cookies via your browser settings.'],
  ['9. Consent', 'By using our website or submitting forms, you consent to our data collection and processing practices described in this policy.'],
  ['10. Changes', 'We may update this Privacy Policy periodically. The latest version will always be published on this page.'],
  ['11. Contact Us', `${SITE.legalName}, ${SITE.address.full} · Email: ${SITE.emailPrimary} / ${SITE.emailSecondary} · Phone: ${SITE.phoneDisplay}.`],
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="Privacy Policy of Grexotix Edutech LLP detailing how personal data is collected, secured, retained, and respected."
        path="/privacy-policy"
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Effective Date: 24 October 2024 · Grexotix Edutech LLP"
        breadcrumbs={[{ label: 'Privacy Policy' }]}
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
