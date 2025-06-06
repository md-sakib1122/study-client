import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaGlobe, FaFacebookF, FaTwitter, FaYoutube, FaGooglePlusG } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-4 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Logo and Contact Info */}
        <div>
          <div className="text-2xl font-bold mb-4">
            <span className="text-white">EDU</span>
            <span className="text-pink-600">PLUS</span>
          </div>
          <p className="text-sm mb-4">
            Lorem ipsum dolor adipisicing amet, consectetur sit elit. Aspernatur incidihil quo officia.
          </p>
          <ul className="text-sm space-y-2">
            <li className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-1 text-pink-600" />
              203, Envato Labs, Behind Alis Steet, Melbourne, Australia
            </li>
            <li className="flex items-center gap-2">
              <FaPhone className="text-pink-600" />
              123-456-789
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-pink-600" />
              contact@yourdomain.com
            </li>
            <li className="flex items-center gap-2">
              <FaGlobe className="text-pink-600" />
              www.yourdomain.com
            </li>
          </ul>
          <div className="flex gap-4 mt-4">
            <a href="#" className="bg-[#3B5998] p-2"><FaFacebookF /></a>
            <a href="#" className="bg-[#00ACED] p-2"><FaTwitter /></a>
            <a href="#" className="bg-[#C4302B] p-2"><FaYoutube /></a>
            <a href="#" className="bg-[#DD4B39] p-2"><FaGooglePlusG /></a>
          </div>
        </div>

        {/* Latest News */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Latest News</h4>
          <div className="text-sm space-y-4">
            <div>
              <p className="font-semibold">Sustainable Construction</p>
              <p className="text-gray-400 text-xs">Mar 08, 2015</p>
            </div>
            <div>
              <p className="font-semibold">Industrial Coatings</p>
              <p className="text-gray-400 text-xs">Mar 08, 2015</p>
            </div>
            <div>
              <p className="font-semibold">Storefront Installations</p>
              <p className="text-gray-400 text-xs">Mar 08, 2015</p>
            </div>
          </div>
          <div className="mt-6">
            <h4 className="text-lg font-semibold">Call Us Now</h4>
            <p className="text-sm mt-2">+61 3 1234 5678</p>
            <p className="text-sm">+12 3 1234 5678</p>
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Useful Links</h4>
          <ul className="text-sm space-y-2">
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Sitemap</a></li>
            <li><a href="#">Policy</a></li>
          </ul>
        </div>

        {/* Opening Hours and Subscribe */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Opening Hours</h4>
          <ul className="text-sm space-y-2">
            <li>Mon - Tues : <span className="float-right">6.00 am - 10.00 pm</span></li>
            <li className="font-bold">Wednes - Thurs : <span className="float-right font-normal">8.00 am - 6.00 pm</span></li>
            <li>Fri : <span className="float-right">3.00 pm - 8.00 pm</span></li>
            <li>Sun : <span className="float-right">Closed</span></li>
            <li>Sat : <span className="float-right">10.00 am - 2.00 pm</span></li>
          </ul>
          <div className="mt-6">
            <h4 className="text-lg font-semibold mb-2">Subscribe Us</h4>
            <div className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-2 text-black"
              />
              <button className="bg-[#1F2C46] px-4">Subscribe</button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
