
import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaGlobe, FaFacebookF, FaTwitter, FaYoutube, FaGooglePlusG } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-4 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

      {/* Logo and Contact Info */}
      <div>
        <div className="text-2xl font-bold mb-4">
        <span className="text-white">Study</span>
        <span className="text-pink-600">PLUS</span>
        </div>
        <p className="text-sm mb-4">
        StudyPLUS is your 24/7 online study companion, always available to support your learning journey.
        </p>
        <ul className="text-sm space-y-2">
        <li className="flex items-start gap-2">
          <FaMapMarkerAlt className="mt-1 text-pink-600" />
          24/7 Online Platform, Accessible Worldwide
        </li>
        <li className="flex items-center gap-2">
          <FaPhone className="text-pink-600" />
          +1 800 123 4567
        </li>
        <li className="flex items-center gap-2">
          <FaEnvelope className="text-pink-600" />
          support@studyplus.com
        </li>
        <li className="flex items-center gap-2">
          <FaGlobe className="text-pink-600" />
          www.studyplus.com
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
          <p className="font-semibold">New 24/7 Live Chat Support</p>
          <p className="text-gray-400 text-xs">Apr 10, 2024</p>
        </div>
        <div>
          <p className="font-semibold">Interactive Study Rooms Launched</p>
          <p className="text-gray-400 text-xs">Mar 28, 2024</p>
        </div>
        <div>
          <p className="font-semibold">Mobile App Now Available</p>
          <p className="text-gray-400 text-xs">Mar 15, 2024</p>
        </div>
        </div>
        <div className="mt-6">
        <h4 className="text-lg font-semibold">Contact Us Anytime</h4>
        <p className="text-sm mt-2">+1 800 123 4567</p>
        <p className="text-sm">support@studyplus.com</p>
        </div>
      </div>

      {/* Useful Links */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Useful Links</h4>
        <ul className="text-sm space-y-2">
        <li><a href="#">FAQ</a></li>
        <li><a href="#">Sitemap</a></li>
        <li><a href="#">Privacy Policy</a></li>
        </ul>
      </div>

      {/* Opening Hours and Subscribe */}
      <div>
        <h4 className="text-lg font-semibold mb-4">Opening Hours</h4>
        <ul className="text-sm space-y-2">
        <li>We are open <span className="float-right font-bold text-pink-600">24/7</span></li>
        <li>Support available <span className="float-right">Anytime</span></li>
        <li>Live Chat <span className="float-right">24 Hours</span></li>
        </ul>
        <div className="mt-6">
        <h4 className="text-lg font-semibold mb-2">Subscribe Us</h4>
        <div className="flex ">
          <input
          type="email"
          placeholder="Your Email"
          className="w-full bg-slate-200 px-4 py-2 text-black"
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