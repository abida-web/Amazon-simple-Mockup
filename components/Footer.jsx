import React from "react";
import {
  FaCcAmazonPay,
  FaCcApplePay,
  FaCcMastercard,
  FaCcPaypal,
  FaCcVisa,
  FaGooglePay,
} from "react-icons/fa";

const Footer = () => {
  const footerLinks = [
    {
      title: "Shop",
      links: [
        { name: "All Products", href: "/" },
        { name: "New Arrivals", href: "/new-arrivals" },
        { name: "Best Sellers", href: "/" },
        { name: "Gift Cards", href: "/gift-cards" },
      ],
    },
    {
      title: "Customer Service",
      links: [
        { name: "Contact Us", href: "/contact" },
        { name: "Shipping Info", href: "/cart" },
        { name: "Returns & Exchanges", href: "/returns" },
        { name: "Size Guide", href: "/size-guide" },
      ],
    },

    {
      title: "Policies",
      links: [
        { name: "Privacy Policy", href: "/" },
        { name: "Terms of Service", href: "/" },
        { name: "Cookie Policy", href: "/" },
        { name: "Accessibility", href: "/" },
        { name: "Modern Slavery Act", href: "/" },
        { name: "Supply Chain", href: "/" },
      ],
    },
    {
      title: "Connect With Us",
      links: [
        { name: "Instagram", href: "https://instagram.com", external: true },
        { name: "Facebook", href: "https://facebook.com", external: true },
        { name: "Twitter", href: "https://twitter.com", external: true },
        { name: "Pinterest", href: "https://pinterest.com", external: true },
        { name: "TikTok", href: "https://tiktok.com", external: true },
        { name: "YouTube", href: "https://youtube.com", external: true },
      ],
    },
  ];

  // Additional footer data you might need
  const footerBottomLinks = [
    { name: "Privacy Policy", href: "/" },
    { name: "Terms of Service", href: "/" },
    { name: "Cookie Settings", href: "/" },
    { name: "Sitemap", href: "/" },
  ];

  const paymentMethods = [
    { name: "Visa", icon: <FaCcVisa size={20} /> },
    { name: "Mastercard", icon: <FaCcMastercard size={20} /> },
    { name: "PayPal", icon: <FaCcPaypal size={20} /> },
    { name: "Apple Pay", icon: <FaCcApplePay size={20} /> },
    { name: "Google Pay", icon: <FaGooglePay size={20} /> },
    { name: "Amazon Pay", icon: <FaCcAmazonPay size={20} /> },
  ];

  const contactInfo = {
    email: "support@yourstore.com",
    phone: "+1 (555) 123-4567",
    hours: "Mon-Fri 9AM-6PM EST",
    address: "123 Fashion St, Style City, ST 12345",
  };
  return (
    <footer className="bg-gray-900 text-white mt-5">
      {/* Main Footer Links */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Our Store</h3>
            <div className="space-y-2 text-gray-300">
              <p>{contactInfo.address}</p>
              <p>Phone: {contactInfo.phone}</p>
              <p>Email: {contactInfo.email}</p>
              <p>Hours: {contactInfo.hours}</p>
            </div>
          </div>

          {/* Dynamic Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-yellow-400 transition-colors duration-200"
                      target={link.external ? "_blank" : "_self"}
                      rel={link.external ? "noopener noreferrer" : ""}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <h4 className="text-sm font-semibold mb-4 text-center">We Accept</h4>
          <div className="flex justify-center items-center gap-4 flex-wrap">
            {paymentMethods.map((method, index) => (
              <div
                key={index}
                className="flex items-center gap-1 text-sm text-gray-300"
              >
                <span>{method.icon}</span>
                <span>{method.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Your Store Name. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {footerBottomLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-yellow-400 text-sm transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
