'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    grade: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, isLoggedIn } = useAuth();
  const router = useRouter();

  // Redirect if already logged in
  if (isLoggedIn) {
    router.push(ROUTES.DASHBOARD);
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('كلمة المرور غير متطابقة');
      return;
    }

    // Validate password length
    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    setIsSubmitting(true);

    const result = await register({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      grade: formData.grade,
    });
    
    if (result.success) {
      router.push(ROUTES.DASHBOARD);
    } else {
      setError(result.message);
    }
    
    setIsSubmitting(false);
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 12,
    border: '1px solid rgba(124, 58, 237, 0.3)',
    background: 'rgba(15, 10, 31, 0.6)',
    color: '#fff',
    fontSize: 15,
    outline: 'none',
  };

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1A1333 0%, #0F0A1F 50%, #0D1B2A 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '100px 16px 40px',
    }}>
      {/* Background Decoration */}
      <div style={{
        position: 'fixed',
        bottom: '10%',
        left: '5%',
        width: 'min(400px, 40vw)',
        height: 'min(400px, 40vw)',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div style={{
        width: '100%',
        maxWidth: 480,
        background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.95) 0%, rgba(15, 10, 31, 0.95) 100%)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(124, 58, 237, 0.3)',
        borderRadius: 24,
        padding: 'clamp(24px, 5vw, 40px)',
        position: 'relative',
        zIndex: 10,
      }}>
        {/* Logo */}
        <Link href={ROUTES.HOME} style={{ display: 'block', textAlign: 'center', marginBottom: 28, textDecoration: 'none' }}>
          <span style={{
            fontSize: 32,
            fontWeight: 800,
            background: 'linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>منتورو</span>
        </Link>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{ color: '#fff', fontSize: 'clamp(22px, 4vw, 28px)', fontWeight: 700, marginBottom: 8 }}>
            إنشاء حساب جديد
          </h1>
          <p style={{ color: '#8B7AA0', fontSize: 14 }}>
            انضم لآلاف الطلاب وابدأ رحلتك التعليمية
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: 12,
            padding: 14,
            marginBottom: 20,
            color: '#EF4444',
            fontSize: 14,
            textAlign: 'center',
          }}>
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Name */}
          <div>
            <label style={{ display: 'block', color: '#D8B4FE', fontSize: 14, marginBottom: 8 }}>
              الاسم بالكامل
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="محمد أحمد"
              required
              style={inputStyle}
            />
          </div>

          {/* Email */}
          <div>
            <label style={{ display: 'block', color: '#D8B4FE', fontSize: 14, marginBottom: 8 }}>
              البريد الإلكتروني
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              required
              style={inputStyle}
            />
          </div>

          {/* Phone */}
          <div>
            <label style={{ display: 'block', color: '#D8B4FE', fontSize: 14, marginBottom: 8 }}>
              رقم الموبايل
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="01xxxxxxxxx"
              required
              style={inputStyle}
            />
          </div>

          {/* Grade */}
          <div>
            <label style={{ display: 'block', color: '#D8B4FE', fontSize: 14, marginBottom: 8 }}>
              الصف الدراسي
            </label>
            <select
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              required
              style={{ ...inputStyle, cursor: 'pointer' }}
            >
              <option value="" style={{ background: '#1A1333' }}>اختر الصف</option>
              <option value="1" style={{ background: '#1A1333' }}>الصف الأول الثانوي</option>
              <option value="2" style={{ background: '#1A1333' }}>الصف الثاني الثانوي</option>
              <option value="3" style={{ background: '#1A1333' }}>الصف الثالث الثانوي</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label style={{ display: 'block', color: '#D8B4FE', fontSize: 14, marginBottom: 8 }}>
              كلمة المرور
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                minLength={8}
                style={{ ...inputStyle, paddingLeft: 50 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#8B7AA0',
                  cursor: 'pointer',
                  padding: 4,
                }}
              >
                <svg style={{ width: 20, height: 20 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label style={{ display: 'block', color: '#D8B4FE', fontSize: 14, marginBottom: 8 }}>
              تأكيد كلمة المرور
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              required
              style={inputStyle}
            />
          </div>

          {/* Terms */}
          <p style={{ color: '#8B7AA0', fontSize: 12, lineHeight: 1.6 }}>
            بالتسجيل، أنت موافق على{' '}
            <Link href="/terms" style={{ color: '#A78BFA', textDecoration: 'none' }}>الشروط والأحكام</Link>
            {' '}و{' '}
            <Link href="/privacy" style={{ color: '#A78BFA', textDecoration: 'none' }}>سياسة الخصوصية</Link>
          </p>

          {/* Submit Button */}
          <Button variant="primary" size="lg" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'جاري إنشاء الحساب...' : 'إنشاء الحساب'}
          </Button>
        </form>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '24px 0' }}>
          <div style={{ flex: 1, height: 1, background: 'rgba(124, 58, 237, 0.2)' }} />
          <span style={{ color: '#8B7AA0', fontSize: 13 }}>أو</span>
          <div style={{ flex: 1, height: 1, background: 'rgba(124, 58, 237, 0.2)' }} />
        </div>

        {/* Social Register */}
        <button
          type="button"
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: 12,
            border: '1px solid rgba(124, 58, 237, 0.3)',
            background: 'rgba(15, 10, 31, 0.6)',
            color: '#fff',
            fontSize: 15,
            fontWeight: 500,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <svg style={{ width: 20, height: 20 }} viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          التسجيل بحساب Google
        </button>

        {/* Login Link */}
        <p style={{ textAlign: 'center', marginTop: 24, color: '#8B7AA0', fontSize: 14 }}>
          عندك حساب؟{' '}
          <Link href={ROUTES.LOGIN} style={{ color: '#A78BFA', fontWeight: 600, textDecoration: 'none' }}>
            سجل دخولك
          </Link>
        </p>
      </div>
    </main>
  );
}
