import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import change_hero_health from '../../assets/img/hero/change_hero_health.webp'
import hero_health_mobile from '../../assets/img/hero/hero_health_mobile.webp'
import campaign_2500_web from '../../assets/img/hero/campaign_2500_web.webp'
import campaign_2500_web_1280 from '../../assets/img/hero/campaign_2500_web_1280.webp'
import campaign_2500_web_avif from '../../assets/img/hero/campaign_2500_web.avif'
import campaign_2500_web_1280_avif from '../../assets/img/hero/campaign_2500_web_1280.avif'
import campaign_2500_mob from '../../assets/img/hero/campaign_2500_mob.webp'
import campaign_2500_mob_480 from '../../assets/img/hero/campaign_2500_mob_480.webp'
import campaign_2500_mob_avif from '../../assets/img/hero/campaign_2500_mob.avif'
import campaign_2500_mob_480_avif from '../../assets/img/hero/campaign_2500_mob_480.avif'
import clean_water_hero_mob from '../../assets/img/projects/projects-details/cleanwater/mob_hero.webp'
import clean_water_hero_web from '../../assets/img/projects/projects-details/cleanwater/hero-section.webp'
import apna_ghar_hero_web from '../../assets/img/projects/projects-details/Apna Ghar/hero.webp'
import apna_ghar_hero_mob from '../../assets/img/projects/projects-details/Apna Ghar/hero_mob.webp'
import { useWebsiteHomeHeroSlides } from '../../hooks/useWebsiteHomeHeroSlides'
import './hero.css'

/**
 * TEMP testing flag — set true to load hero slides from DMS.
 * Keep false for production (static images below). Remove after verifying DMS.
 */
const USE_DMS_HOME_HERO_SLIDES = false

/** Static home hero slides (default). */
const HERO_IMAGES = [
  {
    desktop: campaign_2500_web,
    desktopSrcSetWebp: `${campaign_2500_web_1280} 1280w, ${campaign_2500_web} 1920w`,
    desktopSrcSetAvif: `${campaign_2500_web_1280_avif} 1280w, ${campaign_2500_web_avif} 1920w`,
    mobile: campaign_2500_mob,
    mobileSrcSetWebp: `${campaign_2500_mob_480} 480w, ${campaign_2500_mob} 768w`,
    mobileSrcSetAvif: `${campaign_2500_mob_480_avif} 480w, ${campaign_2500_mob_avif} 768w`,
    desktopWidth: 1920,
    desktopHeight: 686,
    mobileWidth: 768,
    mobileHeight: 1024,
    link: '/membership-campaign',
    alt: 'Join MTJ Foundation Monthly Support Community Campaign',
  },
  {
    desktop: apna_ghar_hero_web,
    mobile: apna_ghar_hero_mob,
    desktopWidth: 1920,
    desktopHeight: 686,
    mobileWidth: 800,
    mobileHeight: 967,
    link: '/donate/apna-ghar',
    alt: 'Apna Ghar - Safe shelter and education for orphans and widows',
  },
  {
    desktop: clean_water_hero_web,
    mobile: clean_water_hero_mob,
    desktopWidth: 1920,
    desktopHeight: 686,
    mobileWidth: 800,
    mobileHeight: 967,
    link: '/donate/clean-water',
    alt: 'Clean Water - Safe drinking water projects across Pakistan',
  },
  {
    desktop: change_hero_health,
    mobile: hero_health_mobile,
    desktopWidth: 1920,
    desktopHeight: 685,
    mobileWidth: 800,
    mobileHeight: 967,
    link: '/donate/health',
    alt: 'Healthcare Services - Free medical camps and treatments',
  },
]

const HeroSlidePicture = ({ image, isLcp }) => {
  const desktopW = image.desktopWidth || 1920
  const desktopH = image.desktopHeight || 686
  const mobileW = image.mobileWidth || 768
  const mobileH = image.mobileHeight || 1024

  return (
    <picture>
      {image.desktopSrcSetAvif && (
        <source
          media="(min-width: 768px)"
          type="image/avif"
          srcSet={image.desktopSrcSetAvif}
          sizes="100vw"
          width={desktopW}
          height={desktopH}
        />
      )}
      <source
        media="(min-width: 768px)"
        type={image.desktopSrcSetWebp ? 'image/webp' : undefined}
        srcSet={image.desktopSrcSetWebp || image.desktop}
        sizes="100vw"
        width={desktopW}
        height={desktopH}
      />
      {image.mobileSrcSetAvif && (
        <source
          type="image/avif"
          srcSet={image.mobileSrcSetAvif}
          sizes="100vw"
          width={mobileW}
          height={mobileH}
        />
      )}
      <img
        src={image.mobile}
        srcSet={image.mobileSrcSetWebp || undefined}
        sizes={image.mobileSrcSetWebp ? '100vw' : undefined}
        width={mobileW}
        height={mobileH}
        alt={image.alt || 'MTJ Foundation campaign banner'}
        className="hero-slide__image"
        loading={isLcp ? 'eager' : 'lazy'}
        fetchPriority={isLcp ? 'high' : 'low'}
        decoding={isLcp ? 'sync' : 'async'}
      />
    </picture>
  )
}

const HeroTrack = ({ images, currentIndex }) => (
  <div className="hero-slider__viewport">
    <div
      className="hero-slider__track"
      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
    >
      {images.map((image, index) => (
        <div className="hero-slider__slide" key={`hero-${index}-${image.link || ''}`}>
          {image.link ? (
            <Link to={image.link} className="hero-slide__link">
              <HeroSlidePicture image={image} isLcp={index === 0} />
            </Link>
          ) : (
            <HeroSlidePicture image={image} isLcp={index === 0} />
          )}
        </div>
      ))}
    </div>
  </div>
)

const HeroNav = ({ onPrev, onNext }) => (
  <div className="hero-nav-container">
    <button
      type="button"
      className="slider-nav-btn slider-nav-prev hero-nav-btn"
      onClick={onPrev}
      aria-label="Previous slide"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
    <button
      type="button"
      className="slider-nav-btn slider-nav-next hero-nav-btn"
      onClick={onNext}
      aria-label="Next slide"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  </div>
)

const Hero = () => {
  const dmsSlides = useWebsiteHomeHeroSlides(
    HERO_IMAGES,
    USE_DMS_HOME_HERO_SLIDES,
  )
  const heroImages = USE_DMS_HOME_HERO_SLIDES ? dmsSlides : HERO_IMAGES
  const [currentIndex, setCurrentIndex] = useState(0)
  const intervalRef = useRef(null)
  const slideCount = heroImages.length || 1
  const lcpSlide = heroImages[0]

  useEffect(() => {
    setCurrentIndex((prev) => (prev >= slideCount ? 0 : prev))
  }, [slideCount])

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (slideCount <= 1) return undefined

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideCount)
    }, 10000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [slideCount])

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount)
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slideCount)
  }

  return (
    <>
      {lcpSlide && (
        <>
          <link
            rel="preload"
            as="image"
            href={lcpSlide.desktop}
            imageSrcSet={lcpSlide.desktopSrcSetAvif || lcpSlide.desktopSrcSetWebp}
            imageSizes="100vw"
            media="(min-width: 768px)"
            fetchPriority="high"
          />
          <link
            rel="preload"
            as="image"
            href={lcpSlide.mobile}
            imageSrcSet={lcpSlide.mobileSrcSetAvif || lcpSlide.mobileSrcSetWebp}
            imageSizes="100vw"
            media="(max-width: 767px)"
            fetchPriority="high"
          />
        </>
      )}
      <section className="hero-slider" aria-label="Featured Campaigns">
        <HeroTrack images={heroImages} currentIndex={currentIndex} />
        {slideCount > 1 && <HeroNav onPrev={handlePrev} onNext={handleNext} />}
      </section>
    </>
  )
}

export default Hero
