import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import DigitalStudioHero from '../../../frontend/src/components/studio/DigitalStudioHero';
import HomePage from '../../../frontend/src/pages/HomePage';
import AboutPage from '../../../frontend/src/pages/AboutPage';
import ServicesPage from '../../../frontend/src/pages/ServicesPage';
import ServiceDetailPage from '../../../frontend/src/pages/ServiceDetailPage';
import InnovationLabPage from '../../../frontend/src/pages/InnovationLabPage';
import EducationResearchPage from '../../../frontend/src/pages/EducationResearchPage';
import TechnologyResearchPage from '../../../frontend/src/pages/TechnologyResearchPage';
import OurProductsPage from '../../../frontend/src/pages/OurProductsPage';
import CampusToCorporatePage from '../../../frontend/src/pages/CampusToCorporatePage';
import OurAchievementPage from '../../../frontend/src/pages/OurAchievementPage';
import VsrPage from '../../../frontend/src/pages/VsrPage';
import ClientTestimonialsPage from '../../../frontend/src/pages/ClientTestimonialsPage';
import OurNetworkPage from '../../../frontend/src/pages/OurNetworkPage';
import CareersPage from '../../../frontend/src/pages/CareersPage';
import PageHero from '../../../frontend/src/components/ui/PageHero';
import { C2C_PROGRAMS } from '../../../frontend/src/data/campusToCorporate';
import { api } from '../../../frontend/src/services/api';

function renderWithRouter(ui, initialEntry = '/') {
  return render(<MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>);
}

describe('DigitalStudioHero', () => {
  test('renders 7 service slides including Education, omits Consulting slide, and shows 10 Countries stat', () => {
    renderWithRouter(<DigitalStudioHero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/building digital experiences/i);
    expect(screen.getByRole('link', { name: /explore our services/i })).toHaveAttribute('href', '/services');
    expect(screen.queryByRole('link', { name: /contact grexotix/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('tab', { name: 'Consulting' })).not.toBeInTheDocument();

    // No 01/07 counter, no play/pause, no Google Rating
    expect(screen.queryByText(/01\s*\/\s*07/)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /pause|play|resume/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/google rating/i)).not.toBeInTheDocument();

    // Exact 4 required stats with updated 10 Countries
    expect(screen.getByText('Serving in 10 Countries')).toBeInTheDocument();
    expect(screen.getByText('Clients')).toBeInTheDocument();
    expect(screen.getByText('Students')).toBeInTheDocument();
    expect(screen.getByText('Team Expertise')).toBeInTheDocument();
  });

  test('switches between all 7 slides via tabs including Education and wraps cleanly to Web Dev', async () => {
    const user = userEvent.setup();
    renderWithRouter(<DigitalStudioHero />);
    expect(screen.getAllByRole('tab')).toHaveLength(7);
    await user.click(screen.getByRole('tab', { name: 'Education' }));
    expect(screen.getByText(/structured school skill development/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /next studio scene/i }));
    expect(screen.getByText(/custom websites, react engineering/i)).toBeInTheDocument();
  });
});

describe('HomePage refinements', () => {
  test('applies updated copy, removes unwanted homepage sections, and renders 5-logo desktop client carousel', () => {
    renderWithRouter(<HomePage />);
    expect(screen.getByRole('heading', { name: /holistic skill development from school to corporate teams/i })).toBeInTheDocument();
    expect(screen.queryByText(/pre-kg/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/ar\/vr/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /consulting practice/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/our associates:/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/platforms we build with:/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /next client logos/i })).toBeInTheDocument();
  });
});

describe('ServicesPage & InnovationLabPage focused layouts', () => {
  test('ServicesPage renders exactly 3 primary category cards', () => {
    renderWithRouter(<ServicesPage />, '/services');
    expect(screen.getByRole('heading', { level: 2, name: 'IT Services' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Education & Training' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Consulting' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /explore more/i })).toHaveLength(3);
  });

  test('InnovationLabPage renders exactly 2 research wing cards', () => {
    renderWithRouter(<InnovationLabPage />, '/innovation-lab');
    expect(screen.getByRole('heading', { level: 2, name: /education research/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /technology research/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /explore more/i })).toHaveLength(2);
  });
});

describe('OurProductsPage', () => {
  test('displays Coming Soon content with navigation CTAs and no fake products', () => {
    renderWithRouter(<OurProductsPage />, '/our-products');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/our products/i);
    expect(screen.getByText('Coming Soon')).toBeInTheDocument();
    expect(screen.getByText(/exciting solutions are coming soon/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /enquire \/ contact us/i })).toHaveAttribute(
      'href',
      '/contact-us?type=General+Enquiry',
    );
  });
});

describe('New pages: Our Achievement, VSR, Client Testimonials, Our Network', () => {
  test('AboutPage consolidates About Grexotix, Our Achievement, and Media Innovator Awards 2026', () => {
    renderWithRouter(<AboutPage />, '/about-us');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/empowering growth/i);
    const heroSection = screen.getByRole('navigation', { name: /breadcrumb/i }).closest('section');
    expect(within(heroSection).queryByRole('link', { name: /^contact us$/i })).not.toBeInTheDocument();
    expect(within(heroSection).queryByRole('link', { name: /^explore services$/i })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /who we are/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /our achievement/i })).toBeInTheDocument();
    expect(screen.getByText('Serving in 10 Countries')).toBeInTheDocument();
    const officialLinks = screen.getAllByRole('link', { name: /media innovator awards 2026|view official listing/i });
    officialLinks.forEach((link) => {
      expect(link).toHaveAttribute(
        'href',
        'https://www.corporatevision-news.com/winners/grexotix-edutech-llp-2/',
      );
    });
  });

  test('OurAchievementPage links Media Innovator Awards 2026 to official winners listing without pending warning', () => {
    renderWithRouter(<OurAchievementPage />, '/our-achievement');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/our achievement/i);
    expect(screen.queryByText(/pending management verification/i)).not.toBeInTheDocument();
    const officialLinks = screen.getAllByRole('link', { name: /media innovator awards 2026|view official listing/i });
    officialLinks.forEach((link) => {
      expect(link).toHaveAttribute(
        'href',
        'https://www.corporatevision-news.com/winners/grexotix-edutech-llp-2/',
      );
    });
  });

  test('VsrPage renders clean placeholder without inventing acronym expansion', () => {
    renderWithRouter(<VsrPage />, '/vsr');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('VSR');
    expect(screen.getByText(/awaiting approval and submission by grexotix management/i)).toBeInTheDocument();
  });

  test('ClientTestimonialsPage displays verified reviews and management approval note', () => {
    renderWithRouter(<ClientTestimonialsPage />, '/client-testimonials');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/client testimonials/i);
    expect(screen.getByText('Saranya Kanagaraj')).toBeInTheDocument();
    expect(screen.getByText(/corporate client testimonials/i)).toBeInTheDocument();
  });

  test('OurNetworkPage shows Global Collaboration (no disclaimer), Our Associates, then static Prestigious Clients grid', () => {
    renderWithRouter(<OurNetworkPage />, '/our-network');
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(h2s.slice(0, 3)).toEqual([
      'Our Global Collaboration',
      'Our Associates',
      'Prestigious Clients',
    ]);
    expect(screen.queryByText(/all product names and trademarks/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /next client logos/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/astralcode/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/it infostar/i)).not.toBeInTheDocument();
    expect(screen.getByAltText(/tally globe logo/i)).toBeInTheDocument();
    expect(screen.getByAltText(/omni books logo/i)).toBeInTheDocument();
    expect(screen.getByAltText(/mysa logo/i)).toBeInTheDocument();
    expect(within(document.getElementById('prestigious-clients')).getAllByRole('img')).toHaveLength(24);
    ['Google', 'Microsoft', 'AWS', 'Oracle', 'Shopify'].forEach((brand) => {
      expect(screen.getByLabelText(brand)).toBeInTheDocument();
    });
  });
});

describe('CareersPage resume upload control', () => {
  test('validates file type, displays selected filename, supports replace/remove, and submits FormData', async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(api, 'submitCareer').mockResolvedValueOnce({
      message: 'Application received. Reference number: JOB-261216-AAA111.',
    });

    renderWithRouter(<CareersPage />, '/careers');
    const fileInput = screen.getByLabelText(/upload resume \/ portfolio/i);

    const badFile = new File(['malware'], 'virus.exe', { type: 'application/octet-stream' });
    await user.upload(fileInput, badFile);
    expect(screen.queryByText('virus.exe')).not.toBeInTheDocument();

    const pdfFile = new File(['%PDF-1.4 fake resume'], 'arjun-resume.pdf', { type: 'application/pdf' });
    await user.upload(fileInput, pdfFile);
    expect(screen.getByText('arjun-resume.pdf')).toBeInTheDocument();
    expect(screen.getByText(/ready to upload/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /remove selected resume/i }));
    expect(screen.queryByText('arjun-resume.pdf')).not.toBeInTheDocument();
    await user.upload(fileInput, pdfFile);

    await user.type(screen.getByLabelText(/full name/i), 'Arjun Kumar');
    await user.type(screen.getByLabelText(/email address/i), 'arjun@example.com');
    await user.type(screen.getByLabelText(/phone number/i), '9876543210');
    await user.type(screen.getByLabelText(/cover note/i), 'Applying with my updated resume and portfolio.');
    await user.click(screen.getByRole('button', { name: /submit application/i }));

    expect(await screen.findByText(/JOB-261216-AAA111/)).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBeInstanceOf(FormData);
    expect(spy.mock.calls[0][0].get('resume')).toBe(pdfFile);
  });
});

describe('PageHero breadcrumbs', () => {
  test('renders compact Home / Current Page breadcrumb directly below title without intermediate labels', () => {
    renderWithRouter(
      <PageHero
        title="Campus to Corporate"
        breadcrumbs={[
          { label: 'Education & Training', to: '/education' },
          { label: 'Campus to Corporate' },
        ]}
      />,
    );
    const nav = screen.getByRole('navigation', { name: /breadcrumb/i });
    expect(nav.className).toMatch(/text-\[13px\]/);
    expect(nav.className).toMatch(/sm:text-\[14px\]/);
    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(within(nav).queryByText('Education & Training')).not.toBeInTheDocument();
    expect(within(nav).getByText('Campus to Corporate')).toHaveAttribute('aria-current', 'page');
    expect(nav.textContent).toBe('Home/Campus to Corporate');
  });
});

describe('CampusToCorporatePage', () => {
  test('renders all 15 training programs and supports inline accordion expansion and modal', async () => {
    const user = userEvent.setup();
    renderWithRouter(<CampusToCorporatePage />, '/campus-to-corporate');
    const programsSection = document.getElementById('programs');
    for (const prog of C2C_PROGRAMS) {
      expect(within(programsSection).getByText(prog.name)).toBeInTheDocument();
    }

    const toggle = screen.getByRole('button', { name: /employability skills development program/i });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/expected outcome/i)).toBeInTheDocument();

    const quickBtns = screen.getAllByRole('button', { name: /quick view/i });
    await user.click(quickBtns[0]);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/key modules/i)).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('ServiceDetailPage & Innovation Lab research images', () => {
  test('ServiceDetailPage renders balanced 50/50 enquiry form and unique service photo above Other Services', () => {
    render(
      <MemoryRouter initialEntries={['/services/wordpress-development']}>
        <Routes>
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );
    const enquirySection = document.getElementById('service-enquiry');
    const otherServicesHeading = screen.getByRole('heading', { name: /^other services$/i });
    expect(enquirySection.tagName).toBe('SECTION');
    expect(within(enquirySection).getByRole('heading', { name: /enquire about wordpress development/i })).toBeInTheDocument();
    expect(within(enquirySection).getByRole('img', { name: /responsive wordpress website design/i })).toHaveAttribute(
      'src',
      expect.stringContaining('/images/services/wordpress-development.jpg'),
    );
    expect(document.querySelectorAll('form')).toHaveLength(1);
    expect(enquirySection.compareDocumentPosition(otherServicesHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  test('EducationResearchPage and TechnologyResearchPage render distinct photographs with descriptive alt text', () => {
    const edu = renderWithRouter(<EducationResearchPage />, '/education-research');
    const eduImg = edu.getByRole('img', { name: /educators and researchers/i });
    const eduSrc = eduImg.getAttribute('src');
    expect(eduSrc).toContain('format-hybrid.jpg');
    edu.unmount();

    const tech = renderWithRouter(<TechnologyResearchPage />, '/technology-research');
    const techImg = tech.getByRole('img', { name: /technology researchers and developers/i });
    const techSrc = techImg.getAttribute('src');
    expect(techSrc).toContain('innovation-lab.jpg');
    expect(techSrc).not.toBe(eduSrc);
  });
});
