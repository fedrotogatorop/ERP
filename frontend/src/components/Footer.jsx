import { FiCpu, FiHeart } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <span className="footer-text">
          © {currentYear} FedTech Toga ERP. All rights reserved.
        </span>
        <span className="footer-text">•</span>
        <span className="footer-text">
          Created with <FiHeart style={{ color: 'var(--danger)', verticalAlign: 'middle' }} /> by{' '}
          <a 
            href="https://fedrotogatorop.fun/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
          >
            FEDRO SAUT WIBISONO TOGATOROP
          </a>
        </span>
        <span className="footer-text">•</span>
        <span className="footer-ai-badge">
          <FiCpu /> AI Powered
        </span>
      </div>
    </footer>
  );
};

export default Footer;
