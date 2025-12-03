'use client';

import Link from 'next/link';
import { featuredCourses } from '@/data/mockData';
import Button from '../ui/Button';
import { ROUTES } from '@/constants/routes';

export default function FeaturedCoursesSection() {
  return (
    <section style={{ 
      padding: 'clamp(60px, 10vw, 100px) 0',
      background: 'linear-gradient(180deg, #0F0A1F 0%, #1A1333 100%)',
      position: 'relative',
    }}>
      {/* Background Decoration */}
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
            ⭐ كورساتنا المُقترحة
          </span>
          <h2 style={{ 
            fontSize: 'clamp(24px, 5vw, 40px)', 
            fontWeight: 700, 
            color: '#fff', 
            marginBottom: 8 
          }}>
            الكورسات المميزة
          </h2>
          <p style={{ color: '#8B7AA0', fontSize: 'clamp(14px, 2.5vw, 18px)', maxWidth: 500 }}>
            ريحنا دماغك وجمعنا لك كورسات على مزاجك، مختارة بحب وعناية 🌟
          </p>
          <Link href={ROUTES.COURSES}>
            <Button variant="outline">
              عرض المزيد من الكورسات
              <svg style={{ width: 18, height: 18, marginRight: 8 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </Link>
        </div>

        {/* Courses Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', 
          gap: 'clamp(20px, 3vw, 28px)' 
        }}>
          {featuredCourses.map((course, index) => (
            <div 
              key={course.id} 
              style={{
                background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.9) 0%, rgba(15, 10, 31, 0.95) 100%)',
                border: '1px solid rgba(124, 58, 237, 0.2)',
                borderRadius: 24,
                overflow: 'hidden',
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
              {/* Thumbnail */}
              <div style={{
                aspectRatio: '16/9',
                background: `linear-gradient(135deg, rgba(${100 + index * 40}, 58, 237, 0.4) 0%, rgba(59, 130, 246, 0.4) 100%)`,
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Badges */}
                <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {course.isPinned && (
                    <span style={{
                      background: 'rgba(16, 185, 129, 0.9)',
                      color: '#fff',
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '5px 12px',
                      borderRadius: 20,
                    }}>
                      📌 كورس مثبت
                    </span>
                  )}
                  <span style={{
                    background: 'rgba(124, 58, 237, 0.9)',
                    backdropFilter: 'blur(4px)',
                    color: '#fff',
                    fontSize: 11,
                    fontWeight: 600,
                    padding: '5px 12px',
                    borderRadius: 20,
                  }}>
                    {course.grade}
                  </span>
                </div>

                {/* Lessons Count */}
                <div style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 12,
                  background: 'rgba(0,0,0,0.7)',
                  backdropFilter: 'blur(4px)',
                  color: '#fff',
                  fontSize: 11,
                  padding: '4px 10px',
                  borderRadius: 6,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}>
                  <svg style={{ width: 12, height: 12 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  {course.lessonsCount} محاضرات
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: 'clamp(16px, 3vw, 24px)' }}>
                {/* Category */}
                <span style={{ 
                  color: '#A78BFA', 
                  fontSize: 12, 
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 10,
                }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#A78BFA' }} />
                  {course.category}
                </span>
                
                {/* Title */}
                <h3 style={{ 
                  color: '#fff', 
                  fontWeight: 700, 
                  fontSize: 'clamp(15px, 2.5vw, 17px)', 
                  marginBottom: 12,
                  lineHeight: 1.5,
                  minHeight: 50,
                }}>
                  {course.title}
                </h3>

                {/* Description */}
                <p style={{ 
                  color: '#8B7AA0', 
                  fontSize: 13, 
                  marginBottom: 16,
                  lineHeight: 1.6,
                }}>
                  {course.description}
                </p>

                {/* Instructor */}
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 10, 
                  marginBottom: 16,
                  padding: 10,
                  background: 'rgba(124, 58, 237, 0.1)',
                  borderRadius: 10,
                }}>
                  <div style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: 14,
                  }}>
                    {course.instructor.charAt(0)}
                  </div>
                  <div>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>{course.instructor}</div>
                    <div style={{ color: '#8B7AA0', fontSize: 11 }}>{course.date}</div>
                  </div>
                </div>

                {/* Price & CTA */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                  paddingTop: 16,
                  borderTop: '1px solid rgba(124, 58, 237, 0.15)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ color: '#fff', fontWeight: 800, fontSize: 'clamp(20px, 3vw, 26px)' }}>
                      {course.price}
                    </span>
                    <span style={{ color: '#8B7AA0', fontSize: 13 }}>جنيهًا</span>
                  </div>
                  <Button variant="primary" size="sm">
                    اشترك الآن
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
