import { ArrowUp } from 'lucide-react';
import { scrollToTop } from '@/lib/scroll';

const Footer = () => (
  <footer className="site-footer">
    <div className="page-container footer-inner">
      <button
        className="brand footer-brand"
        type="button"
        onClick={scrollToTop}
      >
        <span className="brand-mark" aria-hidden="true">&lt;/&gt;</span>
        <span>Themba</span>
      </button>
      <p>Designed and built by Themba Biyela <span>© {new Date().getFullYear()}</span></p>
      <button
        className="back-to-top"
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>
    </div>
  </footer>
);

export default Footer;
