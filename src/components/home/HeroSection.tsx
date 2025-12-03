'use client';

import Link from 'next/link';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { features } from '@/data/mockData';
import { ROUTES } from '@/constants/routes';

export default function HeroSection() {
  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      paddingTop: 80,
      paddingBottom: 40,
    }}>
      {/* Animated Background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, #1A1333 0%, #0F0A1F 50%, #0D1B2A 100%)',
      }} />
      
      {/* Floating Orbs */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '10%',
        width: 'min(500px, 50vw)',
        height: 'min(500px, 50vw)',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.25) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '5%',
        width: 'min(400px, 40vw)',
        height: 'min(400px, 40vw)',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />

      {/* Grid Pattern Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'linear-gradient(rgba(124, 58, 237, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(124, 58, 237, 0.03) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
      }} />
      
      <div style={{ 
        maxWidth: 1400, 
        margin: '0 auto', 
        padding: '0 16px', 
        position: 'relative', 
        zIndex: 10, 
        width: '100%' 
      }}>
        {/* Mobile: Single Column, Desktop: Two Columns */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 500px), 1fr))',
          gap: 40, 
          alignItems: 'center' 
        }}>
          
          {/* Content Side */}
          <div style={{ textAlign: 'center' }}>
            {/* Badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(124, 58, 237, 0.15)',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              borderRadius: 30,
              padding: '6px 14px',
              marginBottom: 16,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981' }} />
              <span style={{ color: '#D8B4FE', fontSize: 12 }}>منصة متكاملة للثانوية العامة</span>
            </div>

            {/* Main Heading */}
            <h1 style={{ 
              fontSize: 'clamp(28px, 7vw, 52px)', 
              fontWeight: 800, 
              marginBottom: 16, 
              lineHeight: 1.2 
            }}>
              <span style={{ color: '#fff' }}>منصة </span>
              <span style={{
                background: 'linear-gradient(135deg, #A78BFA 0%, #60A5FA 50%, #34D399 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>منتورو</span>
            </h1>
            
            <p style={{ 
              color: '#B4A5D0', 
              fontSize: 'clamp(14px, 3vw, 18px)', 
              lineHeight: 1.7, 
              maxWidth: 500,
              margin: '0 auto 24px',
              padding: '0 8px',
            }}>
              منصة متكاملة بها كل ما يحتاجه الطالب ليتفوق في الثانوية العامة مع أفضل المدرسين
            </p>

            {/* Feature Badges */}
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              justifyContent: 'center',
              gap: 8, 
              marginBottom: 28,
              padding: '0 8px',
            }}>
              {features.map((feature, index) => (
                <Badge key={index}>{feature.title}</Badge>
              ))}
            </div>

            {/* CTA Buttons */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 12, 
            }}>
              <Link href={ROUTES.REGISTER}>
                <Button variant="primary" size="lg">
                  اعمل حساب جديد
                </Button>
              </Link>
              <Link href={ROUTES.COURSES}>
                <Button variant="outline" size="lg">
                  تصفح الكورسات
                </Button>
              </Link>
            </div>
          </div>

          {/* Visual Side - Grade Selection */}
          <div style={{ 
            position: 'relative',
            display: 'block',
          }}>
            {/* Main Card */}
            <div style={{
              background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.9) 0%, rgba(15, 10, 31, 0.9) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              borderRadius: 24,
              padding: 'clamp(16px, 4vw, 32px)',
              boxShadow: '0 25px 50px -12px rgba(124, 58, 237, 0.25)',
            }}>
              {/* Header */}
              <div style={{
                textAlign: 'center',
                marginBottom: 20,
              }}>
                <h3 style={{ color: '#fff', fontSize: 18, fontWeight: 700, marginBottom: 8 }}>اختر المدرسين</h3>
                <p style={{ color: '#8B7AA0', fontSize: 14 }}>الصف الثالث الثانوي - علمي علوم</p>
              </div>

              {/* Teachers Preview */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { name: 'محمد صلاح', subject: 'أستاذ اللغة العربية' },
                  { name: 'د/ محمد أيمن', subject: 'أستاذ الأحياء و العلوم المتكاملة' },
                  { name: 'Abdelhamed Hamid', subject: 'English Teacher' },
                ].map((teacher, i) => (
                  <div key={i} style={{
                    background: 'rgba(124, 58, 237, 0.1)',
                    borderRadius: 12,
                    padding: 14,
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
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
                      {teacher.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>{teacher.name}</div>
                      <div style={{ color: '#8B7AA0', fontSize: 12 }}>{teacher.subject}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View More Button */}
              <Link href={ROUTES.TEACHERS} style={{ display: 'block', marginTop: 16 }}>
                <button style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: 12,
                  background: 'transparent',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  color: '#D8B4FE',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}>
                  عرض المزيد من المدرسين
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
