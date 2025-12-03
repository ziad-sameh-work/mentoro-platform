'use client';

import { useState } from 'react';
import Link from 'next/link';
import { allCourses } from '@/data/mockData';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export default function CoursesPage() {
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = allCourses.filter((course) => {
    const matchesGrade = selectedGrade === 'all' || course.grade === selectedGrade;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGrade && matchesSearch;
  });

  return (
    <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
      {/* Header Section */}
      <section style={{
        padding: 'clamp(40px, 6vw, 60px) 0',
        background: 'linear-gradient(180deg, #1A1333 0%, #0F0A1F 100%)',
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h1 style={{
              fontSize: 'clamp(28px, 5vw, 42px)',
              fontWeight: 800,
              color: '#fff',
              marginBottom: 16,
            }}>
              تصفح الكورسات
            </h1>
            <p style={{ color: '#8B7AA0', fontSize: 'clamp(14px, 2.5vw, 18px)', maxWidth: 500, margin: '0 auto' }}>
              اكتشف مجموعة متنوعة من الكورسات اللي بتناسب اهتماماتك وأهدافك التعليمية
            </p>
          </div>

          {/* Search & Filters */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            maxWidth: 800,
            margin: '0 auto',
          }}>
            {/* Search Input */}
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="ابحث عن كورس أو مدرس..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px 20px 16px 50px',
                  borderRadius: 16,
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  background: 'rgba(26, 19, 51, 0.8)',
                  color: '#fff',
                  fontSize: 16,
                  outline: 'none',
                }}
              />
              <svg
                style={{
                  position: 'absolute',
                  right: 20,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 20,
                  height: 20,
                  color: '#8B7AA0',
                }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Grade Filter */}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                onClick={() => setSelectedGrade('all')}
                style={{
                  padding: '10px 20px',
                  borderRadius: 30,
                  border: '1px solid rgba(124, 58, 237, 0.3)',
                  background: selectedGrade === 'all' ? 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)' : 'transparent',
                  color: '#fff',
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                الكل
              </button>
              {['1 ثانوي', '2 ثانوي', '3 ثانوي'].map((grade) => (
                <button
                  key={grade}
                  onClick={() => setSelectedGrade(grade)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 30,
                    border: '1px solid rgba(124, 58, 237, 0.3)',
                    background: selectedGrade === grade ? 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)' : 'transparent',
                    color: '#fff',
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  {grade}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section style={{ padding: 'clamp(40px, 6vw, 60px) 0' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
          {/* Results Count */}
          <p style={{ color: '#8B7AA0', marginBottom: 24, fontSize: 14 }}>
            عدد النتائج: {filteredCourses.length} كورس
          </p>

          {filteredCourses.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <p style={{ color: '#8B7AA0', fontSize: 18 }}>مفيش كورسات تطابق البحث</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(20px, 3vw, 28px)',
            }}>
              {filteredCourses.map((course, index) => (
                <Link key={course.id} href={ROUTES.COURSE_DETAILS(course.id)} style={{ textDecoration: 'none' }}>
                <div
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
                    background: `linear-gradient(135deg, rgba(${100 + index * 30}, 58, 237, 0.4) 0%, rgba(59, 130, 246, 0.4) 100%)`,
                    position: 'relative',
                  }}>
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
                          📌 مثبت
                        </span>
                      )}
                      <span style={{
                        background: 'rgba(124, 58, 237, 0.9)',
                        color: '#fff',
                        fontSize: 11,
                        fontWeight: 600,
                        padding: '5px 12px',
                        borderRadius: 20,
                      }}>
                        {course.grade}
                      </span>
                    </div>
                    <div style={{
                      position: 'absolute',
                      bottom: 12,
                      left: 12,
                      background: 'rgba(0,0,0,0.7)',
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

                    <p style={{ color: '#8B7AA0', fontSize: 13, marginBottom: 16, lineHeight: 1.6 }}>
                      {course.description}
                    </p>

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

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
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
                        عرض التفاصيل
                      </Button>
                    </div>
                  </div>
                </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
