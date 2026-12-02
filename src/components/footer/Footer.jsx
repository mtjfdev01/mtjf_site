import { Link } from 'react-router-dom'
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import './Footer.css'
import logoImg from '../../assets/img/logos/footer_logo.webp'
import googlePlayImg from '../../assets/img/app-stores/play_store.webp'
// import appStoreImg from '../../assets/img/app-stores/app-store.png'

const Footer = () => {
  return (
    <>
    {/* <Newsletter />
    <DonationCta /> */}
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-grid grid grid-12 gap-24">

          {/* Combined Section - Locations, Quick Links, and Blogs */}
          <div className="footer-column footer-combined-section col-12 md-12 lg-12">
             {/* Second Row - Quick Links and Blogs */}
           <div className="footer-row footer-links-row grid gap-24">
              {/* First Column - Logo and Registration Details */}
              <div className="footer-column footer-social-media">
              <div className="footer-logo-wrapper flex flex-col items-start gap-12">
                  <img src={logoImg} alt="MTJ Foundation Logo" className="footer-logo" width="140" height="140" loading="lazy" decoding="async" />
                </div>
                {/* <h4 className="footer-heading h4">Follow Us</h4> */}
                <div className="footer-social-icons">
                  <a
                    href="https://whatsapp.com/channel/0029VaOdgROFi8xkOWfsOl32"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-icon footer-social-whatsapp"
                    aria-label="WhatsApp"
                  >
                    <FaWhatsapp />
                  </a>
                  <a
                    href="https://www.facebook.com/foundation.mtj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-icon footer-social-facebook"
                    aria-label="Facebook"
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href="https://x.com/foundationmtj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-icon footer-social-twitter"
                    aria-label="Twitter"
                  >
                    <FaXTwitter />
                  </a>
                  <a
                    href="https://www.instagram.com/mtjfoundation_pakistan/?hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-icon footer-social-instagram"
                    aria-label="Instagram"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://pk.linkedin.com/company/mtjf-00"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-icon footer-social-linkedin"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn />
                  </a>
                  <a
                    href="https://youtube.com/@foundation_mtj?si=2NdH5biwwMFf8Ayv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-icon footer-social-youtube"
                    aria-label="YouTube"
                  >
                    <FaYoutube />
                  </a>
                </div>
                <div className="footer-app-stores">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.mtj.aqm&hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-app-link footer-app-google"
                    aria-label="Google Play"
                  >
                    <img src={googlePlayImg} alt="Get it on Google Play" width="170" height="50" loading="lazy" decoding="async" />
                  </a>
                  {/* <a
                    href="#"
                    className="footer-app-link footer-app-apple"
                    aria-label="App Store"
                  >
                    <img src={appStoreImg} alt="Download on the App Store" />
                  </a> */}
                </div>
              </div>

              {/* Third Column - Social Media */} 
              <div className="footer-column footer-legal-info">
                <ul className="footer-list flex flex-col gap-12">
                  <li>
                    <span className='footer-label'>National Taxation Number:</span>{' '}
                    <span className="footer-link">I652261-4</span>
                  </li>
                  <li>
                    <span className='footer-label'>Registration Number:</span>{' '}
                    <span className="footer-link">I652261</span>
                  </li>
                  <li>
                    <span className='footer-label'>SECP License No.:</span>{' '}
                    <span className="footer-link">SECP/LRD/Co42/350/2025</span>
                  </li>
                  <li>
                    <span className='footer-label'>Corporate Unique Identification No.:</span>{' '}
                    <span className="footer-link">0329787</span>
                  </li>
                  <li>
                   <small>MTJ Foundation is a Registered NGO under section 42 of Companies Act. 2017 (As Non-Profit Company)</small>
                  </li>
                  {/* <li>
                    <span className='footer-label'>MTJ Foundation Pakistan is a tax-exempt organization under Section 2(36)(c) of the FBR Act.</span>
                  </li> */}
                </ul>
              </div>


              {/* Rightmost Column - Blogs */}
              <div className="footer-column footer-blogs">
                {/* <h4 className="footer-heading h4">Blogs</h4> */}
                <ul className="footer-list flex flex-col gap-12">
                  <li>
                    <Link to="/blogs" className="footer-link">Blogs</Link>
                  </li>
                  <li>
                    <Link to="/volunteerRegistration" className="footer-link">Registration</Link>
                  </li>
                  {/* <li>
                    <Link to="/contact" className="footer-link">Contact Us</Link>
                  </li> */}
                </ul>
              </div>
              {/* Third Column - Quick Links */}
              <div className="footer-column footer-quick-links">
                <h3 className="footer-heading h4">Quick Links</h3>
                <ul className="footer-list flex flex-col gap-12">
                <li>
                    <Link to="/home" className="footer-link">Home</Link>
                  </li>
                  <li>
                    <Link to="/about" className="footer-link">About Us</Link>
                  </li>
                  <li>
                    <Link to="/projects" className="footer-link">Our Programs</Link>
                  </li>
                  <li>
                    <Link to="/volunteerRegistration" className="footer-link">Volunteer</Link>
                  </li>
                  <li>
                    <Link to="/careers" className="footer-link">Careers</Link>
                  </li>
                  <li>
                    <Link to="/contact" className="footer-link">Contact Us</Link>
                  </li>
                  {/* <li>
                    <a
                      href="/pdfs/policies/Privacy Policy.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                    >
                      Privacy Policy
                    </a>
                  </li> */}
                   <li>
                    <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
                  </li>
                </ul>
              </div>

            </div>
            {/* Second  */}
            <div className="footer-row footer-locations-row">
              <Link to="/contact" className="footer-link">
                <h3 className="footer-heading h4">Regional Offices</h3>
              </Link>
              <ul className="footer-list flex flex-col gap-12">
                <li className="footer-location-item">
                  <div className="footer-location-city">Tulamba (Head Office)</div>
                  <div className="footer-location-address">
                  MTJ Foundation Secretariat, Makhdum Pur Road, Tulamba, District Khanewal, Pakistan
                  </div>
                  <div className="footer-location-contacts">
                    <a href="tel:061111786853" className="footer-link">061-111-786-853</a>
                    <a href="tel:03032440000" className="footer-link">0303-2440000</a>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@mtjfoundation.org" target="_blank" rel="noopener noreferrer" className="footer-link">info@mtjfoundation.org</a>
                    <a href="tel:03036660221" className="footer-link">Feedback: 0303-6660221</a>
                  </div>
                </li>
                <li className="footer-location-item">
                <div className="footer-location-city">Karachi</div>
                  <div className="footer-location-address">
                    Office No. 1, 190-1/A, Khayyam Chambers Nursery Market, Block 2, P.E.C.H.S, Main Shahrah-e-Faisal, Karachi
                  </div>
                  <div className="footer-location-contacts">
                    <a href="tel:021111786853" className="footer-link">021-111-786-853</a>
                    <a href="tel:03002001575" className="footer-link">0300-2001575</a>
                  </div>
                </li>
                
                <li className="footer-location-item">
                  <div className="footer-location-city">Multan</div>
                  <div className="footer-location-address">
                    House #89, Block C, Model Town Phase-2, Multan
                  </div>
                  <div className="footer-location-contacts">
                    <a href="tel:061111786853" className="footer-link">061-111-786-853</a>
                    <a href="tel:03032440000" className="footer-link">0303-2440000</a>
                  </div>
                </li>
                
                <li className="footer-location-item">
                  <div className="footer-location-city">Faisalabad</div>
                  <div className="footer-location-address">
                    Jamia Al-Hasanain, Green Town, Faisalabad
                  </div>
                  <div className="footer-location-contacts">
                    <a href="tel:041111786853" className="footer-link">041-111-786-853</a>
                    <a href="tel:03004463903" className="footer-link">0300-4463903</a>
                  </div>  
                </li>
                
                <li className="footer-location-item">
                  <div className="footer-location-city">Lahore</div>
                  <div className="footer-location-address">
                    Office #59-B, Faisal Town, Opposite Moon Market, Lahore
                  </div>
                  <div className="footer-location-contacts">
                    <a href="tel:042111786853" className="footer-link">042-111-786-853</a>
                    <a href="tel:03004425557" className="footer-link">0300-4425557</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        </div>
        <div className="footer-copyright">
          <span className='footer-label'>© Copyright 2026 MTJ Foundation</span>
        </div>
      </footer>
    </>
  );
};

export default Footer;
