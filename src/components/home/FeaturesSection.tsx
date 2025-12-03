'use client';

import Link from 'next/link';
import { platformFeatures } from '@/data/mockData';
import Button from '../ui/Button';

// SVG Icons Component
const FeatureIcon = ({ type }: { type: string }) => {
  const iconStyle = { width: 32, height: 32, color: '#A78BFA' };
  
  switch (type) {
    case 'users':
      return (
        <svg style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      );
    case 'trophy':
      return (
        <svg style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      );
    case 'pencil':
      return (
        <svg style={iconStyle} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      );
    default:
      return null;
  }
};

export default function FeaturesSection() {
  return (
    <section style={{ 
      padding: 'clamp(60px, 10vw, 100px) 0',
      background: 'linear-gradient(180deg, #1A1333 0%, #0F0A1F 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background Decoration */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 'min(800px, 90vw)',
        height: 400,
        background: 'radial-gradient(ellipse, rgba(124, 58, 237, 0.1) 0%, transparent 70%)',
        filter: 'blur(60px)',
      }} />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px', position: 'relative', zIndex: 10 }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(40px, 6vw, 60px)' }}>
          <span style={{
            display: 'inline-block',
            background: 'rgba(124, 58, 237, 0.15)',
            border: '1px solid rgba(124, 58, 237, 0.3)',
            borderRadius: 30,
            padding: '8px 24px',
            fontSize: 14,
            color: '#D8B4FE',
            marginBottom: 20,
          }}>
            ازاي منتورو هتساعدك
          </span>
          <h2 style={{ 
            fontSize: 'clamp(24px, 5vw, 40px)', 
            fontWeight: 700, 
            color: '#fff', 
            marginBottom: 16 
          }}>
            ازاي بسطناهالك
          </h2>
          <p style={{ 
            color: '#8B7AA0', 
            fontSize: 'clamp(14px, 2.5vw, 18px)', 
            maxWidth: 600, 
            margin: '0 auto' 
          }}>
            منصة متكاملة بها كل ما يحتاجه الطالب ليتفوق
          </p>
        </div>

        {/* Features Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
          gap: 'clamp(16px, 3vw, 24px)',
        }}>
          {platformFeatures.map((feature, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(26, 19, 51, 0.6)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(124, 58, 237, 0.15)',
                borderRadius: 20,
                padding: 'clamp(24px, 4vw, 32px)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(124, 58, 237, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(26, 19, 51, 0.6)';
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.15)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Icon */}
              <div style={{
                width: 70,
                height: 70,
                borderRadius: 16,
                background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)',
                border: '1px solid rgba(124, 58, 237, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
              }}>
                <FeatureIcon type={feature.iconType} />
              </div>

              {/* Title */}
              <h3 style={{ 
                color: '#fff', 
                fontWeight: 700, 
                fontSize: 'clamp(18px, 3vw, 22px)', 
                marginBottom: 12 
              }}>
                {feature.title}
              </h3>

              {/* Description */}
              <p style={{ 
                color: '#8B7AA0', 
                fontSize: 'clamp(13px, 2vw, 15px)',
                lineHeight: 1.7,
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Study Anywhere Section */}
        <div style={{
          marginTop: 'clamp(50px, 8vw, 80px)',
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15) 0%, rgba(59, 130, 246, 0.1) 100%)',
          border: '1px solid rgba(124, 58, 237, 0.2)',
          borderRadius: 24,
          padding: 'clamp(30px, 5vw, 50px)',
          textAlign: 'center',
        }}>
          <h3 style={{ 
            color: '#fff', 
            fontSize: 'clamp(20px, 4vw, 28px)', 
            fontWeight: 700, 
            marginBottom: 16 
          }}>
            ذاكر في اي وقت، في أي مكان
          </h3>
          <p style={{ 
            color: '#8B7AA0', 
            fontSize: 'clamp(14px, 2.5vw, 16px)', 
            marginBottom: 24,
            maxWidth: 600,
            margin: '0 auto 24px',
          }}>
            يعني دلوقتي وفرنالك منافذ تقدر تشتري من خلالها الأكواد والكتب في جميع المحافظات
          </p>
          <Link href="/stores">
            <Button variant="primary" size="lg">
              شوف منافذ البيع القريبة ليك
            </Button>
          </Link>
        </div>

        {/* Join Teachers CTA */}
        <div style={{
          marginTop: 'clamp(30px, 5vw, 50px)',
          background: 'rgba(26, 19, 51, 0.6)',
          border: '1px solid rgba(124, 58, 237, 0.2)',
          borderRadius: 24,
          padding: 'clamp(30px, 5vw, 50px)',
          textAlign: 'center',
        }}>
          <h3 style={{ 
            color: '#fff', 
            fontSize: 'clamp(18px, 3.5vw, 24px)', 
            fontWeight: 700, 
            marginBottom: 12 
          }}>
            عايز تنضم لينا في فريق منتورو؟
          </h3>
          <p style={{ 
            color: '#8B7AA0', 
            fontSize: 'clamp(13px, 2vw, 15px)', 
            marginBottom: 24,
            maxWidth: 600,
            margin: '0 auto 24px',
          }}>
            يمكنك الآن الانضمام لفريق المعلمين على المنصة، والمشاركة في تدريس المناهج التعليمية للصفوف الثانوية
          </p>
          <Button variant="outline" size="lg">
            ابدأ رحلتك الآن
          </Button>
        </div>
      </div>
    </section>
  );
}
