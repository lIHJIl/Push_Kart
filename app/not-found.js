import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found — PushKart',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <div className="not-found-page fade-in-up">
      <div className="not-found-code">404</div>
      <div className="not-found-illustration">
        <svg width="200" height="160" viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g transform="translate(50, 20)">
            <circle cx="15" cy="110" r="10" fill="none" stroke="#c2c6d3" strokeWidth="3"/>
            <circle cx="55" cy="110" r="10" fill="none" stroke="#c2c6d3" strokeWidth="3"/>
            <path d="M15 110 L30 80 L70 80 L70 110" fill="none" stroke="#6495ED" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <rect x="26" y="55" width="26" height="28" rx="4" fill="#F4F7FF" stroke="#c2c6d3" strokeWidth="2"/>
            <text x="39" y="74" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="800" fontSize="12" fill="#c2c6d3" textAnchor="middle">?</text>
            <path d="M50 30 Q60 10 70 30" fill="none" stroke="#ED9564" strokeWidth="2" strokeLinecap="round" strokeDasharray="4,4"/>
          </g>
        </svg>
      </div>
      <h1 className="headline-lg not-found-title">Page not found</h1>
      <p className="body-md not-found-subtitle">
        Looks like this page rode off into the distance.
      </p>
      <Link href="/" className="btn-primary not-found-cta">
        <span className="material-symbols-outlined">home</span>
        Back to Home
      </Link>
    </div>
  );
}
