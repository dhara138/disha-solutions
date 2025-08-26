import HeroSection from "../components/HeroSection";
import Services from "../components/Services";
import CaseStudies from "../components/CaseStudies";
import Testimonials from "../components/Testimonials";
import BlogPreview from "../components/BlogPreview";
import ContactCTA from "../components/ContactCTA_old";
import Layout from "../components/Layout";

export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <Services />
      <CaseStudies />
      <Testimonials />
      <BlogPreview />
      <ContactCTA />
    </Layout>
  );
}
