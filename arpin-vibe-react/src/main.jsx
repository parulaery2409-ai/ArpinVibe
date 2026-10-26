import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './react-shell.css';

const pageNames = new Set([
  'index.html', 'shop.html', 'product-detail.html', 'cart.html', 'checkout.html',
  'wishlist.html', 'orders.html', 'auth.html', 'admin.html', 'performance.html',
]);

function pageFromLocation() {
  const name = window.location.pathname.split('/').pop() || 'index.html';
  return pageNames.has(name) ? name : 'index.html';
}

function App() {
  const [page, setPage] = useState(pageFromLocation);

  useEffect(() => {
    const handleNavigation = (event) => {
      const link = event.target.closest('a[href]');
      if (!link || link.target === '_blank') return;
      const url = new URL(link.href, window.location.origin);
      if (url.origin !== window.location.origin || !pageNames.has(url.pathname.split('/').pop())) return;
      event.preventDefault();
      window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
      setPage(pageFromLocation());
    };
    const handlePopState = () => setPage(pageFromLocation());
    document.addEventListener('click', handleNavigation);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.removeEventListener('click', handleNavigation);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(`/legacy/${page}`)
      .then((response) => response.text())
      .then((html) => {
        if (cancelled) return;
        const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] || html;
        document.getElementById('legacy-page').innerHTML = body.replaceAll('src="app.js"', '');
        document.title = html.match(/<title>(.*?)<\/title>/i)?.[1] || 'Arpin Vibe';
        document.dispatchEvent(new Event('DOMContentLoaded'));
      });
    return () => { cancelled = true; };
  }, [page]);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/legacy/app.js';
    script.onload = () => document.dispatchEvent(new Event('DOMContentLoaded'));
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return <main id="legacy-page" aria-live="polite" />;
}

createRoot(document.getElementById('root')).render(<App />);
