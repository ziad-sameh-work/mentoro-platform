'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from '../ui/Button';
import { PUBLIC_NAV_LINKS, AUTH_NAV_LINKS, ROUTES } from '@/constants/routes';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { user, isLoggedIn, logout, isLoading } = useAuth();
  const router = useRouter();
  
  // Get navigation links based on auth state
  const navLinks = isLoggedIn ? AUTH_NAV_LINKS : PUBLIC_NAV_LINKS;

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'rgba(26, 19, 51, 0.9)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(124, 58, 237, 0.2)',
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
            {/* Logo */}
            <Link href="/" style={{ textDecoration: 'none' }}>
              <span style={{
                fontSize: 26,
                fontWeight: 800,
                background: 'linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>منتورو</span>
            </Link>

            {/* Desktop Navigation */}
            {!isMobile && (
              <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                {navLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href} 
                    style={{ 
                      color: '#D8B4FE', 
                      textDecoration: 'none',
                      fontSize: 15,
                      fontWeight: 500,
                      transition: 'color 0.3s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#D8B4FE'}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}

            {/* Desktop Auth Buttons / User Menu */}
            {!isMobile && !isLoading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {isLoggedIn && user ? (
                  // Logged in - show user info
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Link href={ROUTES.PROFILE} style={{ textDecoration: 'none' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 36,
                          height: 36,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff',
                          fontWeight: 600,
                          fontSize: 14,
                        }}>
                          {user.name.charAt(0)}
                        </div>
                        <span style={{ color: '#D8B4FE', fontSize: 14 }}>{user.name.split(' ')[0]}</span>
                      </div>
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        router.push('/');
                      }}
                      style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        borderRadius: 8,
                        color: '#EF4444',
                        padding: '8px 12px',
                        fontSize: 13,
                        cursor: 'pointer',
                      }}
                    >
                      خروج
                    </button>
                  </div>
                ) : (
                  // Not logged in - show auth buttons
                  <>
                    <Link href={ROUTES.LOGIN}>
                      <Button variant="ghost" size="sm">تسجيل الدخول</Button>
                    </Link>
                    <Link href={ROUTES.REGISTER}>
                      <Button variant="primary" size="sm">إنشاء حساب</Button>
                    </Link>
                  </>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            {isMobile && (
              <button
                onClick={() => setIsMenuOpen(true)}
                style={{
                  background: 'rgba(124, 58, 237, 0.2)',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  borderRadius: 10,
                  color: '#fff',
                  padding: 10,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg style={{ width: 24, height: 24 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      {isMenuOpen && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(4px)',
            zIndex: 100,
            transition: 'opacity 0.3s',
          }}
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: isMenuOpen ? 0 : '-100%',
        width: 'min(320px, 85vw)',
        height: '100vh',
        background: 'linear-gradient(180deg, #1A1333 0%, #0F0A1F 100%)',
        borderLeft: '1px solid rgba(124, 58, 237, 0.3)',
        zIndex: 101,
        transition: 'right 0.3s ease-in-out',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: isMenuOpen ? '-10px 0 40px rgba(0, 0, 0, 0.5)' : 'none',
      }}>
        {/* Sidebar Header */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid rgba(124, 58, 237, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Link href="/" style={{ textDecoration: 'none' }} onClick={() => setIsMenuOpen(false)}>
            <span style={{
              fontSize: 24,
              fontWeight: 800,
              background: 'linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>منتورو</span>
          </Link>
          
          <button
            onClick={() => setIsMenuOpen(false)}
            style={{
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 10,
              color: '#EF4444',
              padding: 8,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg style={{ width: 20, height: 20 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '16px',
                marginBottom: 8,
                borderRadius: 12,
                textDecoration: 'none',
                color: '#D8B4FE',
                fontSize: 16,
                fontWeight: 500,
                background: 'rgba(124, 58, 237, 0.1)',
                border: '1px solid rgba(124, 58, 237, 0.15)',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(124, 58, 237, 0.25)';
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                e.currentTarget.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(124, 58, 237, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.15)';
                e.currentTarget.style.color = '#D8B4FE';
              }}
            >
              <span style={{ fontSize: 20 }}>{link.icon}</span>
              {link.label}
              <svg style={{ width: 16, height: 16, marginRight: 'auto' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
          ))}
        </nav>

        {/* Sidebar Footer - Auth Buttons or User Info */}
        <div style={{
          padding: '20px',
          borderTop: '1px solid rgba(124, 58, 237, 0.2)',
          background: 'rgba(15, 10, 31, 0.5)',
        }}>
          {isLoggedIn && user ? (
            // Logged in - show user info and logout
            <>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: 16,
                background: 'rgba(124, 58, 237, 0.1)',
                borderRadius: 12,
                marginBottom: 12,
              }}>
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 16,
                }}>
                  {user.name.charAt(0)}
                </div>
                <div>
                  <div style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>{user.name}</div>
                  <div style={{ color: '#8B7AA0', fontSize: 12 }}>
                    {user.role === 'student' ? 'طالب' : user.role === 'teacher' ? 'مدرس' : 'أدمن'}
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  logout();
                  router.push('/');
                }}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: 12,
                  background: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#EF4444',
                  fontSize: 16,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                تسجيل الخروج
              </button>
            </>
          ) : (
            // Not logged in - show auth buttons
            <>
              <Link href={ROUTES.LOGIN} onClick={() => setIsMenuOpen(false)} style={{ display: 'block', marginBottom: 12 }}>
                <button style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: 12,
                  background: 'transparent',
                  border: '2px solid rgba(124, 58, 237, 0.5)',
                  color: '#D8B4FE',
                  fontSize: 16,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}>
                  تسجيل الدخول
                </button>
              </Link>
              <Link href={ROUTES.REGISTER} onClick={() => setIsMenuOpen(false)} style={{ display: 'block' }}>
                <button style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                  border: 'none',
                  color: '#fff',
                  fontSize: 16,
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(124, 58, 237, 0.4)',
                }}>
                  إنشاء حساب مجاني
                </button>
              </Link>
            </>
          )}
          
          {/* Social Links */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: 12, 
            marginTop: 20,
            paddingTop: 20,
            borderTop: '1px solid rgba(124, 58, 237, 0.15)',
          }}>
            {['facebook', 'twitter', 'instagram'].map((social) => (
              <a 
                key={social}
                href="#" 
                style={{ 
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'rgba(124, 58, 237, 0.15)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D8B4FE',
                }}
              >
                <svg style={{ width: 18, height: 18 }} fill="currentColor" viewBox="0 0 24 24">
                  {social === 'facebook' && <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>}
                  {social === 'twitter' && <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>}
                  {social === 'instagram' && <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
