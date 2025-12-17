import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Blocca il reflow durante la navigazione
    const scrollToTop = () => {
      // Forza lo scroll immediato in tutti i modi possibili
      if (window.scrollY !== 0) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      if (document.documentElement.scrollTop !== 0) {
        document.documentElement.scrollTop = 0;
      }
      if (document.body.scrollTop !== 0) {
        document.body.scrollTop = 0;
      }
    };

    // Scroll immediato
    scrollToTop();
    
    // Scroll sincrono prima del paint
    requestAnimationFrame(() => {
      scrollToTop();
      // Doppio check dopo il paint
      requestAnimationFrame(scrollToTop);
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;

