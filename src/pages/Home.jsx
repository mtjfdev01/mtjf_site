import React, { Suspense, lazy } from "react";
import Hero from "../components/hero/Hero";
import { useInViewOnce } from "../hooks/useInViewOnce";
import { home_testimonials } from "../utils/variables";
import AnimatedSection from "../components/common/AnimatedSection";
import "../components/projects/ProjectsCardsAnimation.css";

const DonationForm = lazy(() =>
  import("../components/donationForm/DonationForm")
);
const HeroContent = lazy(() =>
  import("../components/heroContent/HeroContent")
);
const DonationFeatures = lazy(() =>
  import("../components/donationfeatures/DonationFeatures")
);
const CtaCircles = lazy(() =>
  import("../components/ctaCircles/CtaCircles")
);
const Projects = lazy(() => import("../components/projects/Projects"));
const Stats = lazy(() => import("../components/stats/Stats"));
const BrandArea = lazy(() => import("../components/brands/brands"));
const ProjectsTestimonial = lazy(() =>
  import("../components/projectsTestimonial/ProjectsTestimonial")
);
const HomeInfoSection = lazy(() =>
  import("../components/homeInfoSection/HomeInfoSection")
);
const OtherWaysToDonate = lazy(() =>
  import("../components/waysToDonate/OtherWaysToDonate")
);
const Newsletter = lazy(() => import("../components/newsletter/Newsletter"));
const DonationCta = lazy(() =>
  import("../components/donationCta/DonationCta")
);
const Footer = lazy(() => import("../components/footer/Footer"));

const SectionPlaceholder = ({ minHeight }) => (
  <div aria-hidden="true" style={{ minHeight, width: "100%" }} />
);

const LazySection = ({
  minHeight = "280px",
  rootMargin = "300px",
  immediate = false,
  children,
}) => {
  const [ref, isInView] = useInViewOnce({ rootMargin, threshold: 0.01 });
  const shouldRender = immediate || isInView;

  return (
    <div ref={ref} style={{ minHeight: shouldRender ? undefined : minHeight }}>
      {shouldRender ? (
        <Suspense fallback={<SectionPlaceholder minHeight={minHeight} />}>
          {children}
        </Suspense>
      ) : (
        <SectionPlaceholder minHeight={minHeight} />
      )}
    </div>
  );
};

const Home = ({ showHomeInfoSection = false }) => {
  return (
    <>
      <main id="main-content">
        <Hero />
        <div className="home-page-animated">
          <LazySection minHeight="320px" immediate={true}>
            <AnimatedSection index={0}>
              <DonationForm
                formId="home-donation-form"
                layout="vertical"
                showProjectSelect={true}
              />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="260px" immediate={true}>
            <AnimatedSection index={1}>
              <HeroContent />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="420px">
            <AnimatedSection index={2}>
              <DonationFeatures />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="560px">
            <AnimatedSection index={3}>
              <CtaCircles />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="640px">
            <AnimatedSection index={4}>
              <Projects />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="680px">
            <AnimatedSection index={5}>
              <Stats />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="240px">
            <AnimatedSection index={6}>
              <BrandArea />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="420px">
            <AnimatedSection index={7}>
              <ProjectsTestimonial
                videos={home_testimonials.videos}
                title={home_testimonials.title}
                subtitle={home_testimonials?.subtitle}
              />
            </AnimatedSection>
          </LazySection>

          {showHomeInfoSection && (
            <LazySection minHeight="320px">
              <AnimatedSection index={8}>
                <HomeInfoSection />
              </AnimatedSection>
            </LazySection>
          )}

          <LazySection minHeight="360px">
            <AnimatedSection index={showHomeInfoSection ? 9 : 8}>
              <OtherWaysToDonate />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="280px">
            <AnimatedSection index={showHomeInfoSection ? 10 : 9}>
              <Newsletter />
            </AnimatedSection>
          </LazySection>

          <LazySection minHeight="260px">
            <AnimatedSection index={showHomeInfoSection ? 11 : 10}>
              <DonationCta />
            </AnimatedSection>
          </LazySection>
        </div>
      </main>

      <LazySection minHeight="520px">
        <Footer />
      </LazySection>
    </>
  );
};

export default Home;
