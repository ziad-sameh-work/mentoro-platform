'use client';

import Link from 'next/link';
import { teachers } from '@/data/mockData';
import Button from '../ui/Button';
import { ROUTES } from '@/constants/routes';

export default function TeachersSection() {
  return (
    <section style={{ 
      padding: 'clamp(60px, 10vw, 100px) 0',
      background: 'linear-gradient(180deg, #0F0A1F 0%, #1A1333 100%)',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 1,
        background: 'linear-gradient(90deg, transparent, rgba(124, 58, 237, 0.3), transparent)',
      }} />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
        {/* Section Header */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 16,
          marginBottom: 'clamp(30px, 5vw, 50px)',
        }}>
          <span style={{
            display: 'inline-block',
            background: 'rgba(124, 58, 237, 0.15)',
            border: '1px solid rgba(124, 58, 237, 0.3)',
            borderRadius: 30,
            padding: '8px 24px',
            fontSize: 14,
            color: '#D8B4FE',
          }}>
            👨‍🏫 نخبة المدرسين
          </span>
          <h2 style={{ 
            fontSize: 'clamp(24px, 5vw, 40px)', 
            fontWeight: 700, 
            color: '#fff', 
            marginBottom: 8 
          }}>
            اختر مدرسك المفضل
          </h2>
          <p style={{ color: '#8B7AA0', fontSize: 'clamp(14px, 2.5vw, 18px)' }}>
            أفضل المدرسين في مصر لمساعدتك على التفوق
          </p>
        </div>

        {/* Teachers Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', 
          gap: 'clamp(20px, 3vw, 28px)' 
        }}>
          {teachers.map((teacher) => (
            <div 
              key={teacher.id} 
              style={{
                background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.9) 0%, rgba(15, 10, 31, 0.95) 100%)',
                border: '1px solid rgba(124, 58, 237, 0.2)',
                borderRadius: 24,
                padding: 'clamp(20px, 4vw, 32px)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(124, 58, 237, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.2)';
              }}
            >
              {/* Avatar */}
              <div style={{
                width: 100,
                height: 100,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: 36,
                fontWeight: 700,
                color: '#fff',
                boxShadow: '0 10px 30px rgba(124, 58, 237, 0.3)',
              }}>
                {teacher.name.charAt(0)}
              </div>

              {/* Name */}
              <h3 style={{ 
                color: '#fff', 
                fontWeight: 700, 
                fontSize: 'clamp(16px, 2.5vw, 20px)', 
                marginBottom: 8 
              }}>
                {teacher.name}
              </h3>

              {/* Subject */}
              <p style={{ 
                color: '#A78BFA', 
                fontSize: 14, 
                marginBottom: 20 
              }}>
                {teacher.subject}
              </p>

              {/* View Courses Button */}
              <Link href={`${ROUTES.COURSES}?instructor=${encodeURIComponent(teacher.name)}`}>
                <Button variant="outline" size="sm">
                  عرض الكورسات
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* View More */}
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Link href={ROUTES.TEACHERS}>
            <Button variant="primary">
              عرض المزيد من المدرسين
              <svg style={{ width: 18, height: 18, marginRight: 8 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
