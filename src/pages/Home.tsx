import SEO from "../components/ui/SEO";
import Hero from "../components/home/Hero";
import ScrollGallery from "../components/home/ScrollGallery";
import SeriesGrid from "../components/home/SeriesGrid";
import StudioManifesto from "../components/home/StudioManifesto";
import Testimonials from "../components/home/Testimonials";
import FinalCta from "../components/home/FinalCta";
import { seo } from "../content/site";

export default function Home() {
  return (
    <>
      <SEO title={seo.home.title} description={seo.home.description} />
      <Hero />
      <ScrollGallery />
      <SeriesGrid />
      <StudioManifesto />
      <Testimonials />
      <FinalCta />
    </>
  );
}
