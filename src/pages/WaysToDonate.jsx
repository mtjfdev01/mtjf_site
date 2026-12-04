import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import PageHeader from '../components/pageHeader/PageHeader'
import DonateImage from '../assets/img/donate/donate.webp'
import DonateLgImage from '../assets/img/donate/donate_xs.webp'
const WaysToDonateSection = lazy(() => import('../components/waysToDonate/WaysToDonateSection'))
const OtherWaysToDonate = lazy(() => import('../components/waysToDonate/OtherWaysToDonate'))
const Footer = lazy(() => import('../components/footer/Footer'))

const WaysToDonate = () => {
  const location = useLocation()
  const initialMainTab = location.state?.mainTab || 'online-banking'
  const [sectionRef, showSection] = useIntersectionObserver({ 
    rootMargin: '50px',
    loadImmediately: true 
  })
  
  const [footerRef, showFooter] = useIntersectionObserver({ 
    rootMargin: '200px'
  })

  return (
    <>
    <div className='d-none md:d-block'>
      <PageHeader title={'Main Donation Page'} image={DonateLgImage}/>
    </div>
    <div className='md:d-none'>
    <PageHeader title={'Main Donation Page'} image={DonateImage}/>
    </div>
      <div ref={sectionRef}>
        {showSection && (
          <Suspense fallback={null}>
           
            <WaysToDonateSection initialMainTab={initialMainTab} />
          </Suspense>
        )}
      </div>

      <div ref={footerRef} style={{ minHeight: '200px' }}>
        {showFooter && (
          <Suspense fallback={null}>
           <OtherWaysToDonate />
            <Footer />
          </Suspense>
        )}
      </div>
    </>
  )
}

export default WaysToDonate

