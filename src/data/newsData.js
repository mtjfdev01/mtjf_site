import newsHero from '../assets/img/mediapage/latest-hero.webp'
import news1 from '../assets/img/mediapage/news.webp'
import media1 from '../assets/img/mediapage/media.webp'
import impacts1 from '../assets/img/mediapage/impacts.webp'
import downloads1 from '../assets/img/mediapage/downloads.webp'

export const newsList = [
  {
    id: 'market-update',
    date: 'Feb 12, 2026',
    title: 'Market Update: Key Highlights',
    category: 'News',
    image: news1,
    link: '/news/market-update'
  },
  {
    id: 'foundation-in-media',
    date: 'Jan 28, 2026',
    title: 'Foundation Featured in Media',
    category: 'Media',
    image: media1,
    link: '/news/foundation-in-media'
  },
  {
    id: 'impact-report-q1',
    date: 'Jan 15, 2026',
    title: 'Impact Report – Q1',
    category: 'Impacts',
    image: impacts1,
    link: '/news/impact-report-q1'
  },
  {
    id: 'downloads-update',
    date: 'Dec 18, 2025',
    title: 'New Downloads Available',
    category: 'Downloads',
    image: downloads1,
    link: '/news/downloads-update'
  },
]

export const newsHeroImage = newsHero
