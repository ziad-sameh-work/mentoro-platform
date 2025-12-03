'use client';

import { useState } from 'react';
import { teachers, allCourses } from '@/data/mockData';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';

export default function TeachersPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTeachers = teachers.filter((teacher) =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
              المدرسين
            </h1>
            <p style={{ color: '#8B7AA0', fontSize: 'clamp(14px, 2.5vw, 18px)', maxWidth: 500, margin: '0 auto' }}>
              نخبة من أفضل المدرسين في مصر لمساعدتك على التفوق
            </p>
          </div>

          {/* Search */}
          <div style={{ maxWidth: 500, margin: '0 auto' }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="ابحث عن مدرس..."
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
          </div>
        </div>
      </section>

      {/* Teachers Grid */}
      <section style={{ padding: 'clamp(40px, 6vw, 60px) 0' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 16px' }}>
          <p style={{ color: '#8B7AA0', marginBottom: 24, fontSize: 14 }}>
            عدد المدرسين: {filteredTeachers.length}
          </p>

          {filteredTeachers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <p style={{ color: '#8B7AA0', fontSize: 18 }}>مفيش مدرسين يطابقوا البحث</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 'clamp(20px, 3vw, 28px)',
            }}>
              {filteredTeachers.map((teacher) => {
                const teacherCourses = allCourses.filter(c => c.instructor === teacher.name).length;
                
                return (
                  <div
                    key={teacher.id}
                    style={{
                      background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.9) 0%, rgba(15, 10, 31, 0.95) 100%)',
                      border: '1px solid rgba(124, 58, 237, 0.2)',
                      borderRadius: 24,
                      padding: 'clamp(24px, 4vw, 32px)',
                      transition: 'all 0.3s ease',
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

                    {/* Info */}
                    <div style={{ textAlign: 'center' }}>
                      <h3 style={{
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: 'clamp(18px, 3vw, 22px)',
                        marginBottom: 8,
                      }}>
                        {teacher.name}
                      </h3>
                      <p style={{
                        color: '#A78BFA',
                        fontSize: 14,
                        marginBottom: 12,
                      }}>
                        {teacher.subject}
                      </p>
                      <p style={{
                        color: '#8B7AA0',
                        fontSize: 13,
                        lineHeight: 1.7,
                        marginBottom: 20,
                      }}>
                        {teacher.bio}
                      </p>

                      {/* Stats */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 24,
                        marginBottom: 20,
                        padding: '16px 0',
                        borderTop: '1px solid rgba(124, 58, 237, 0.15)',
                        borderBottom: '1px solid rgba(124, 58, 237, 0.15)',
                      }}>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>{teacher.coursesCount}</div>
                          <div style={{ color: '#8B7AA0', fontSize: 12 }}>كورس</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>{teacher.studentsCount.toLocaleString()}</div>
                          <div style={{ color: '#8B7AA0', fontSize: 12 }}>طالب</div>
                        </div>
                      </div>

                      {/* Action */}
                      <Link href={`${ROUTES.COURSES}?instructor=${encodeURIComponent(teacher.name)}`}>
                        <Button variant="primary">
                          عرض الكورسات
                        </Button>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
