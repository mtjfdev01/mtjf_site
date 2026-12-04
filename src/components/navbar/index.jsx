import {useState, useEffect} from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BiSolidDonateHeart } from 'react-icons/bi'
import { FaHeart, FaUsers } from 'react-icons/fa'
import './index.css' 
import Hamburger from '../hamburgermenu/Hamburger'
import Mobilenavbar from '../mobilenavbar/Mobilenavbar'
import MobileNavBrand from '../mobilenavbar/MobileNavBrand'
import Loader from '../Loader/Loader'
import logo from '../../assets/img/logos/only_logo.webp'
// import ZakatCountdownBanner from './ZakatCountdownBanner'
// import MobileZakatCountdownBanner from '../mobilenavbar/MobileZakatCountdownBanner'

// Navigation items mapping
const navItems = [
  { name: "Home", path: "/home" },
  { name: "About", path: "/about" },
  { name: "Programs", path: "/projects" },
  // { name: "Appeals", path: "/appeals" },
  // { name: "Blogs", path: "/blogs " },
  { name: "Volunteer", path: "/volunteerRegistration " },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
  // { name: "Ramadan 2026", path: "", submenu:[{name:'Zakat', path:'/projects/ramzan-zakat'},{name:'Zakat Calculator', path:'/zakat-calculator'}, {name:'Fitrana', path:'/fitrana'}, {name:'Laylatul Qadr', path:'/laylat-ul-qadar'}, {name:'Gaza Relief', path:'/gaza'}] },
  // { name: "Media", path: "/media", submenu: [{ name: "Downloads", path: "/media/downloads" }] },
  // { name: "Qurbani 2026 ", path: "/qurbani2026"},
  // { name: "Qurbani 2026 ", path: "", submenu:[{name:'Qurbani', path:'/projects/qurbani'}] },
];

const Navbar = () => {
   const [activeLink, setActiveLink] = useState("Home");
   const [navigating, setNavigating] = useState(false);
   const location = useLocation();
   const navigate = useNavigate();
   // const observerRef = useRef(null);
   
   // Always use white background for all states
   const [isLightTheme, setIsLightTheme] = useState(false);

   const hideNavActionButtons = [
     '/membership-campaign',
     '/test-checkout',
   ].some(
     (page) =>
       location.pathname === page || location.pathname.startsWith(page + '/')
   );

   // Update active link based on current route
   useEffect(() => {
     const currentPath = location.pathname.trim();
     
     // Check each nav item to see if current path matches
    const matchedItem = navItems.find(item => {
      const itemPath = item.path.trim();
      const isHome =
        (currentPath === '/' || currentPath === '/home') &&
        item.name === 'Home';
      const isExactMatch =
        currentPath === itemPath || currentPath === itemPath + ' ';
      const isProjectDetail =
        item.path.trim() === '/projects' &&
        currentPath.startsWith('/projects/');
      const isAppealsDetail =
        item.path.trim() === '/appeals' &&
        currentPath.startsWith('/appeals/');
      return isHome || isExactMatch || isProjectDetail || isAppealsDetail;
    });
     
     if (matchedItem) {
       setActiveLink(matchedItem.name);
     } else {
       // Default to Home if no match found
       setActiveLink("Home");
     }
   }, [location.pathname]);

   useEffect(() => {
     setNavigating(false);
   }, [location.pathname]);

   const startNavigation = (path) => {
     const targetPath = (path || '').trim();
     const currentPath = location.pathname.trim();
     if (targetPath && targetPath !== currentPath) {
       setNavigating(true);
     }
   };

  const handleClick = (linkName, path) => {
    // Scroll to top on current page first
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setActiveLink(linkName);
    startNavigation(path);
    
    // Wait for scroll to complete, then navigate
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        navigate(path);
      });
    });
  };

  const handleNavigate = (path) => {
    startNavigation(path);
    navigate(path);
  };

  const scrollToDonationForm = () => {
    // Try multiple selectors to find the donation form
    const donationForm = document.querySelector('.donation-form') || 
                        document.querySelector('.donation-form-card') ||
                        document.querySelector('[class*="donation-form"]');
    
    if (donationForm) {
      donationForm.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start' 
      });
      
      // Focus on the form for better accessibility
      const firstInput = donationForm.querySelector('input, select, button');
      if (firstInput) {
        setTimeout(() => {
          firstInput.focus();
        }, 500);
      }
    } else {
      // If form not found (lazy loading), retry after a delay
      setTimeout(() => {
        scrollToDonationForm();
      }, 300);
    }
  };
  return (
    <>
    <Loader loading={navigating} />
    <div className="nav-outer">
    <div className={`nav-container rounded ${isLightTheme ? 'nav-light-theme' : 'nav-dark-theme'}`}>
        <div className='nav-row-1'>
            {/* logo section */}
            <div className='flex items-center logo_section'>
                <div className='logo'>
                  <Link to="/home" onClick={() => startNavigation('/home')} aria-label="MTJ Foundation Home">
                    <img src={logo} alt='MTJ Foundation Logo' width="48" height="48" decoding="async" />
                  </Link>
                </div>
                <MobileNavBrand onNavigationStart={startNavigation} />
            </div>
            {/* menu section - desktop only */}
            <nav className='d-none md:d-block' aria-label="Main Navigation" style={{fontSize:'1vw'}}>
              <ul className={`hvr flex gap-24 ${isLightTheme ? 'text-white' : 'text-dark'}`}>
                 {navItems.map((item) => (
                <li key={item.name} className={`nav-item ${item.submenu ? 'nav-item-has-sub' : ''}`}>
                  <Link
                    className={activeLink === item.name ? "active" : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(item.name, item.path);
                    }}
                    to={item.path}
                  >
                    {item.name}
                  </Link>
                  {item.submenu && (
                    <ul className="nav-submenu">
                      {item.submenu.map((subItem) => (
                        <li key={subItem.name}>
                          <Link
                            to={subItem.path}
                            className={activeLink === subItem.name ? "active" : ""}
                            onClick={(e) => {
                              e.preventDefault();
                              handleClick(subItem.name, subItem.path);
                            }}
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              </ul>
            </nav>

            {/* button section - desktop */}
            {!hideNavActionButtons && (
            <div className='nav-btn-group d-none md:d-flex'>
              <button 
                className='btn btn-zakat-nav' 
                onClick={() => handleNavigate('/membership-campaign')}
                aria-label="Join Our Support Community"
              >
                <span className="btn-donate-content">
                  <span className="vertical-donation-replica-progress-goal-icon" aria-hidden="true">
                    <FaUsers className="vertical-donation-replica-progress-goal-users" />
                    <FaHeart className="vertical-donation-replica-progress-goal-heart" />
                  </span>
                  <span>Join Our Support Community</span>
                </span>
              </button>
              <button 
                className='btn btn--alert btn-donate-animated' 
                onClick={() => handleNavigate('/donate')}
                aria-label="Navigate to donation form"
              >
                <span className="btn-donate-content">
                  <BiSolidDonateHeart className="btn-donate-icon" size={20} />
                  <span>Donate Now</span>
                </span>
              </button>
            </div>
            )}
            <div className='md:d-none'>
              <Hamburger/>
            </div>
        </div>
        {/* Row 2 - mobile only buttons */}
        {!hideNavActionButtons && (
        <div className='nav-row-2 md:d-none'>
          <button 
            className='btn btn-zakat-nav nav-row-2__btn' 
            onClick={() => handleNavigate('/membership-campaign')}
            aria-label="Join Our Support Community"
          >
            <span className="btn-donate-content">
              <span className="vertical-donation-replica-progress-goal-icon" aria-hidden="true">
                <FaUsers className="vertical-donation-replica-progress-goal-users" />
                <FaHeart className="vertical-donation-replica-progress-goal-heart" />
              </span>
              <span>Join Our Support Community</span>
            </span>
          </button>
          <button 
            className='btn btn--alert btn-donate-animated nav-row-2__btn'  
            onClick={() => handleNavigate('/donate')}
            aria-label="Navigate to donation form"
          >
            <span className="btn-donate-content">
              <BiSolidDonateHeart className="btn-donate-icon" size={16} aria-hidden="true" />
              <span>Donate Now</span>
            </span>
          </button>
        </div>
        )}
      </div>
      {/* <MobileZakatCountdownBanner /> */}
      {/* <ZakatCountdownBanner /> */}
    </div>
           <div>
            <Mobilenavbar onNavigationStart={startNavigation} />
           </div>
           </>
         
  )
}
export default Navbar
