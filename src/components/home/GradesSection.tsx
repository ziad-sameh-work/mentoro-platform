'use client';

import Link from 'next/link';
import { grades } from '@/data/mockData';
import { ROUTES } from '@/constants/routes';

export default function GradesSection() {
  return (
    <section style={{ 
      padding: 'clamp(60px, 10vw, 100px) 0',
      background: '#0F0A1F',
      position: 'relative',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
        {/* Section Header */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          gap: 16,
          marginBottom: 'clamp(30px, 5vw, 50px)',
          textAlign: 'center',
        }}>
          <span style={{
            display: 'inline-block',
            background: 'rgba(124, 58, 237, 0.15)',
            border: '1px solid rgba(124, 58, 237, 0.3)',
            borderRadius: 30,
            padding: '8px 24px',
            fontSize: 14,
            color: '#D8B4FE',
            alignSelf: 'center',
          }}>
            📚 مواد منتورو
          </span>
          <h2 style={{ 
            fontSize: 'clamp(24px, 5vw, 40px)', 
            fontWeight: 700, 
            color: '#fff', 
            marginBottom: 8 
          }}>
            اكتشف المواد المتاحة
          </h2>
          <p style={{ 
            color: '#8B7AA0', 
            fontSize: 'clamp(14px, 2.5vw, 18px)', 
            maxWidth: 600,
            margin: '0 auto',
          }}>
            يا غالي، سهّلنا عليك البحث بإنشاء محرك بحث للكورسات. تقدر بكل سهولة توصل للكورس اللي يناسبك 🚀
          </p>
        </div>

        {/* Grades Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', 
          gap: 'clamp(16px, 3vw, 24px)' 
        }}>
          {grades.map((grade) => (
            <div
              key={grade.id}
              style={{
                background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.8) 0%, rgba(15, 10, 31, 0.9) 100%)',
                border: '1px solid rgba(124, 58, 237, 0.2)',
                borderRadius: 20,
                padding: 'clamp(20px, 4vw, 28px)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(124, 58, 237, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.2)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Grade Title */}
              <h3 style={{ 
                color: '#fff', 
                fontWeight: 700, 
                fontSize: 'clamp(16px, 2.5vw, 20px)', 
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <span style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                }}>
                  {grade.id}
                </span>
                {grade.name}
              </h3>

              {/* Subjects */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {grade.subjects.map((subject, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '12px 16px',
                      background: 'rgba(124, 58, 237, 0.1)',
                      borderRadius: 10,
                      color: '#D8B4FE',
                      fontSize: 14,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(124, 58, 237, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(124, 58, 237, 0.1)';
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#A78BFA' }} />
                    {subject}
                  </div>
                ))}
              </div>

              {/* View More */}
              <Link href={`${ROUTES.COURSES}?grade=${grade.id} ثانوي`} style={{ display: 'block', marginTop: 16 }}>
                <button style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: 10,
                  background: 'transparent',
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  color: '#A78BFA',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}>
                  عرض المزيد
                  <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
