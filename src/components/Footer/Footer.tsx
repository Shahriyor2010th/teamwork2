import React, { useState } from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <footer className="sb-footer">
      <div className="sb-footer-container">
        {/* Top Section: Brand + Navigation Columns */}
        <div className="sb-footer-top">
          {/* Left Column: Logo & Socials */}
          <div className="sb-footer-brand">
            <a href="/" className="sb-footer-logo" aria-label="Supabase Home">
              <svg
                className="sb-footer-logo-icon"
                width="24"
                height="24"
                viewBox="0 0 109 113"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z"
                  fill="url(#footer_paint0_linear)"
                />
                <path
                  d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z"
                  fill="url(#footer_paint1_linear)"
                  fillOpacity="0.2"
                />
                <path
                  d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z"
                  fill="#3ECF8E"
                />
                <defs>
                  <linearGradient
                    id="footer_paint0_linear"
                    x1="53.9738"
                    y1="54.974"
                    x2="94.1635"
                    y2="71.8295"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#249361" />
                    <stop offset="1" stopColor="#3ECF8E" />
                  </linearGradient>
                  <linearGradient
                    id="footer_paint1_linear"
                    x1="36.1558"
                    y1="30.578"
                    x2="54.4844"
                    y2="65.0806"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop />
                    <stop offset="1" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="sb-footer-logo-text">supabase</span>
            </a>

            <div className="sb-footer-socials">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="sb-social-link"
                aria-label="Twitter"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="sb-social-link"
                aria-label="GitHub"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Columns: Links */}
          <div className="sb-footer-links-grid">
            {/* Product Column */}
            <div className="sb-footer-column">
              <h4 className="sb-footer-heading">Product</h4>
              <ul className="sb-footer-list">
                <li><a href="#database">Database</a></li>
                <li><a href="#authentication">Authentication</a></li>
                <li><a href="#storage">Storage</a></li>
                <li className="sb-footer-coming-soon">
                  <span>Functions</span>
                  <span className="sb-footer-subtext">Coming soon</span>
                </li>
                <li><a href="#pricing">Pricing</a></li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="sb-footer-column">
              <h4 className="sb-footer-heading">Resources</h4>
              <ul className="sb-footer-list">
                <li><a href="#support">Support</a></li>
                <li><a href="#case-studies">Case Studies</a></li>
                <li><a href="#system-status">System Status</a></li>
                <li><a href="#terms">Terms of service</a></li>
                <li><a href="#shaxriyor">It was made by Shaxriyor</a></li>
              </ul>
            </div>

            {/* Developers Column */}
            <div className="sb-footer-column">
              <h4 className="sb-footer-heading">Developers</h4>
              <ul className="sb-footer-list">
                <li><a href="#docs">Documentation</a></li>
                <li><a href="#api">API Reference</a></li>
                <li><a href="#guides">Guides</a></li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="sb-footer-column">
              <h4 className="sb-footer-heading">Company</h4>
              <ul className="sb-footer-list">
                <li><a href="#blog">Blog</a></li>
                <li><a href="#open-source">Open Source</a></li>
                <li><a href="#humans">Humans.txt</a></li>
                <li><a href="#lawyers">Lawyers.txt</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright & Theme Switcher */}
        <div className="sb-footer-bottom">
          <p className="sb-footer-copyright">© Supabase Inc</p>

          <div className="sb-theme-switcher" role="group" aria-label="Theme Switcher">
            {/* Sun Icon */}
            <svg
              className={`sb-theme-icon ${!isDarkMode ? 'is-active' : ''}`}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <line x1="12" y1="2" x2="12" y2="4" />
              <line x1="12" y1="20" x2="12" y2="22" />
              <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
              <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
              <line x1="2" y1="12" x2="4" y2="12" />
              <line x1="20" y1="12" x2="22" y2="12" />
              <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
              <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
            </svg>

            {/* Toggle Pill */}
            <button
              type="button"
              role="switch"
              aria-checked={isDarkMode}
              aria-label="Toggle dark mode"
              className={`sb-theme-toggle ${isDarkMode ? 'is-dark' : ''}`}
              onClick={() => setIsDarkMode((prev) => !prev)}
            >
              <span className="sb-theme-thumb" />
            </button>

            {/* Moon Icon */}
            <svg
              className={`sb-theme-icon ${isDarkMode ? 'is-active' : ''}`}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;