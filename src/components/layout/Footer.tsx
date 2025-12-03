'use client';

import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/context/AuthContext';

export default function Footer() {
  const { isLoggedIn } = useAuth();

  // Public links (always shown)
  const publicPlatformLinks = [
    { href: ROUTES.COURSES, label: 'الكورسات' },
    { href: ROUTES.TEACHERS, label: 'المدرسين' },
    { href: ROUTES.STORES, label: 'منافذ البيع' },
  ];
  
  // Auth-only links (shown only when logged in)
  const authPlatformLinks = [
    { href: ROUTES.DASHBOARD, label: 'لوحة التحكم' },
    { href: ROUTES.MY_COURSES, label: 'كورساتي' },
  ];

  const footerLinks = {
    platform: isLoggedIn 
      ? [...publicPlatformLinks, ...authPlatformLinks]
      : publicPlatformLinks,
    grades: [
      { href: '/courses?grade=1 ثانوي', label: 'أولى ثانوي' },
      { href: '/courses?grade=2 ثانوي', label: 'تانية ثانوي' },
      { href: '/courses?grade=3 ثانوي', label: 'تالتة ثانوي' },
    ],
    support: [
      { href: '/faq', label: 'الأسئلة الشائعة' },
      { href: '/contact', label: 'تواصل معانا' },
    ],
  };

  return (
    <footer style={{
      backgroundColor: '#080510',
      position: 'relative',
    }}>
      {/* Top Gradient Line */}
      <div style={{
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(124, 58, 237, 0.5), transparent)',
      }} />

      {/* Newsletter Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)',
        borderBottom: '1px solid rgba(124, 58, 237, 0.15)',
        padding: 'clamp(32px, 5vw, 48px) 16px',
      }}>
        <div style={{ maxWidth: 500, margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ 
            color: '#fff', 
            fontSize: 'clamp(18px, 4vw, 24px)', 
            fontWeight: 700, 
            marginBottom: 8 
          }}>
            اشترك في النشرة البريدية
          </h3>
          <p style={{ color: '#8B7AA0', fontSize: 14, marginBottom: 20 }}>
            خليك أول واحد يعرف العروض والكورسات الجديدة
          </p>
          <div style={{ 
            display: 'flex', 
            gap: 10,
            flexDirection: 'column',
          }}>
            <input 
              type="email" 
              placeholder="الإيميل بتاعك"
              style={{
                width: '100%',
                background: 'rgba(26, 19, 51, 0.8)',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                borderRadius: 10,
                padding: '12px 16px',
                color: '#fff',
                fontSize: 14,
                outline: 'none',
              }}
            />
            <button style={{
              width: '100%',
              background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
              border: 'none',
              borderRadius: 10,
              padding: '12px 20px',
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}>
              اشترك دلوقتي
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div style={{ 
        maxWidth: 1200, 
        margin: '0 auto', 
        padding: 'clamp(32px, 5vw, 48px) 16px clamp(24px, 4vw, 32px)' 
      }}>
        {/* Links Grid - Compact on Mobile */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px 16px',
          marginBottom: 32,
        }}>
          {/* Logo & Social - Full Width on Mobile */}
          <div style={{ gridColumn: '1 / -1' }}>
            <Link href="/" style={{ display: 'inline-block', marginBottom: 12, textDecoration: 'none' }}>
              <span style={{
                fontSize: 24,
                fontWeight: 800,
                background: 'linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>منتورو</span>
            </Link>
            <p style={{ 
              color: '#8B7AA0', 
              fontSize: 13, 
              lineHeight: 1.7, 
              marginBottom: 16,
              maxWidth: 300,
            }}>
              منصة تعليمية للثانوية العامة مع أفضل المدرسين
            </p>
            
            {/* Social Links */}
            <div style={{ display: 'flex', gap: 8 }}>
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <a 
                  key={social}
                  href="#" 
                  style={{ 
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: 'rgba(124, 58, 237, 0.15)',
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#D8B4FE',
                  }}
                >
                  <svg style={{ width: 16, height: 16 }} fill="currentColor" viewBox="0 0 24 24">
                    {social === 'facebook' && <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>}
                    {social === 'twitter' && <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>}
                    {social === 'instagram' && <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>}
                    {social === 'youtube' && <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 12 }}>المنصة</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {footerLinks.platform.map((link) => (
                <li key={link.href} style={{ marginBottom: 8 }}>
                  <Link href={link.href} style={{ color: '#8B7AA0', fontSize: 13, textDecoration: 'none' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Grades Links */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 12 }}>الصفوف</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {footerLinks.grades.map((link) => (
                <li key={link.href} style={{ marginBottom: 8 }}>
                  <Link href={link.href} style={{ color: '#8B7AA0', fontSize: 13, textDecoration: 'none' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 12 }}>الدعم</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {footerLinks.support.map((link) => (
                <li key={link.href} style={{ marginBottom: 8 }}>
                  <Link href={link.href} style={{ color: '#8B7AA0', fontSize: 13, textDecoration: 'none' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Auth Links - Only show when not logged in */}
          {!isLoggedIn && (
            <div>
              <h4 style={{ color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 12 }}>الحساب</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ marginBottom: 8 }}>
                  <Link href={ROUTES.LOGIN} style={{ color: '#8B7AA0', fontSize: 13, textDecoration: 'none' }}>
                    تسجيل الدخول
                  </Link>
                </li>
                <li style={{ marginBottom: 8 }}>
                  <Link href={ROUTES.REGISTER} style={{ color: '#8B7AA0', fontSize: 13, textDecoration: 'none' }}>
                    إنشاء حساب
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid rgba(124, 58, 237, 0.15)',
          paddingTop: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          textAlign: 'center',
        }}>
          <p style={{ color: '#6B5B80', fontSize: 12 }}>
            © 2025 منتورو. كل الحقوق محفوظة
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ color: '#6B5B80', fontSize: 12 }}>صنع بـ</span>
            <span style={{ color: '#EF4444', fontSize: 12 }}>❤️</span>
            <span style={{ color: '#6B5B80', fontSize: 12 }}>في مصر 🇪🇬</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
