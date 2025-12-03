'use client';

import { use } from 'react';
import Link from 'next/link';
import { getCourseById, getLessonsByCourseId, currentUser, isUserEnrolled, isLessonCompleted } from '@/data/mockData';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export default function CourseDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const courseId = parseInt(id);
  const course = getCourseById(courseId);
  const lessons = getLessonsByCourseId(courseId);
  const isEnrolled = currentUser ? isUserEnrolled(currentUser.id, courseId) : false;

  if (!course) {
    return (
      <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 16px', textAlign: 'center' }}>
          <h1 style={{ color: '#fff', fontSize: 24, marginBottom: 16 }}>الكورس غير موجود</h1>
          <Link href={ROUTES.COURSES}>
            <Button variant="primary">العودة للكورسات</Button>
          </Link>
        </div>
      </main>
    );
  }

  const completedCount = currentUser ? lessons.filter(l => isLessonCompleted(currentUser!.id, l.id)).length : 0;
  const progress = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

  return (
    <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(180deg, #1A1333 0%, #0F0A1F 100%)',
        padding: 'clamp(40px, 6vw, 60px) 0',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 40 }}>
            {/* Course Info */}
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                <span style={{
                  background: 'rgba(124, 58, 237, 0.2)',
                  color: '#D8B4FE',
                  padding: '6px 14px',
                  borderRadius: 20,
                  fontSize: 13,
                }}>{course.category}</span>
                <span style={{
                  background: 'rgba(59, 130, 246, 0.2)',
                  color: '#93C5FD',
                  padding: '6px 14px',
                  borderRadius: 20,
                  fontSize: 13,
                }}>{course.grade}</span>
              </div>

              <h1 style={{ color: '#fff', fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700, marginBottom: 16, lineHeight: 1.4 }}>
                {course.title}
              </h1>

              <p style={{ color: '#8B7AA0', fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
                {course.description}
              </p>

              {/* Instructor */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: 16,
                background: 'rgba(124, 58, 237, 0.1)',
                borderRadius: 12,
                marginBottom: 24,
              }}>
                <div style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 20,
                }}>
                  {course.instructor.charAt(0)}
                </div>
                <div>
                  <div style={{ color: '#fff', fontWeight: 600, fontSize: 16 }}>{course.instructor}</div>
                  <div style={{ color: '#8B7AA0', fontSize: 13 }}>المدرس</div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <svg style={{ width: 20, height: 20, color: '#A78BFA' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span style={{ color: '#D8B4FE', fontSize: 14 }}>{lessons.length} محاضرة</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <svg style={{ width: 20, height: 20, color: '#A78BFA' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span style={{ color: '#D8B4FE', fontSize: 14 }}>{course.date}</span>
                </div>
              </div>
            </div>

            {/* Price Card */}
            <div>
              <div style={{
                background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.95) 0%, rgba(15, 10, 31, 0.95) 100%)',
                border: '1px solid rgba(124, 58, 237, 0.3)',
                borderRadius: 20,
                padding: 24,
              }}>
                {/* Thumbnail */}
                <div style={{
                  aspectRatio: '16/9',
                  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.4) 0%, rgba(59, 130, 246, 0.4) 100%)',
                  borderRadius: 12,
                  marginBottom: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <div style={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <svg style={{ width: 28, height: 28, color: '#fff' }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>

                {/* Price */}
                <div style={{ textAlign: 'center', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8 }}>
                    <span style={{ color: '#fff', fontSize: 36, fontWeight: 800 }}>{course.price}</span>
                    <span style={{ color: '#8B7AA0', fontSize: 16 }}>جنيهًا</span>
                  </div>
                </div>

                {/* Action Button */}
                {isEnrolled ? (
                  <Link href={ROUTES.MY_COURSES} style={{ display: 'block' }}>
                    <Button variant="primary" size="lg">
                      الذهاب لكورساتي
                    </Button>
                  </Link>
                ) : (
                  <Button variant="primary" size="lg">
                    اشترك الآن
                  </Button>
                )}

                {isEnrolled && (
                  <div style={{ marginTop: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ color: '#8B7AA0', fontSize: 13 }}>التقدم</span>
                      <span style={{ color: '#A78BFA', fontSize: 13 }}>{progress}%</span>
                    </div>
                    <div style={{ height: 6, background: 'rgba(124, 58, 237, 0.2)', borderRadius: 3 }}>
                      <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, #7C3AED, #3B82F6)', borderRadius: 3 }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lessons Section */}
      <section style={{ padding: 'clamp(40px, 6vw, 60px) 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 16px' }}>
          <h2 style={{ color: '#fff', fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 700, marginBottom: 24 }}>
            محتوى الكورس ({lessons.length} محاضرة)
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {lessons.map((lesson, index) => {
              const isCompleted = currentUser ? isLessonCompleted(currentUser.id, lesson.id) : false;
              const canWatch = isEnrolled && !lesson.isLocked;

              return (
                <div
                  key={lesson.id}
                  style={{
                    background: 'rgba(26, 19, 51, 0.6)',
                    border: '1px solid rgba(124, 58, 237, 0.15)',
                    borderRadius: 12,
                    padding: 16,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    opacity: lesson.isLocked && !isEnrolled ? 0.6 : 1,
                  }}
                >
                  {/* Number/Status */}
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: isCompleted ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)' : 'rgba(124, 58, 237, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: 14,
                    flexShrink: 0,
                  }}>
                    {isCompleted ? (
                      <svg style={{ width: 20, height: 20 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: '#fff', fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{lesson.title}</div>
                    <div style={{ color: '#8B7AA0', fontSize: 13 }}>{lesson.duration}</div>
                  </div>

                  {/* Action */}
                  {canWatch ? (
                    <Link href={ROUTES.WATCH(courseId, lesson.id)}>
                      <button style={{
                        padding: '8px 16px',
                        borderRadius: 8,
                        background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                        border: 'none',
                        color: '#fff',
                        fontSize: 13,
                        fontWeight: 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}>
                        <svg style={{ width: 16, height: 16 }} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                        شاهد
                      </button>
                    </Link>
                  ) : (
                    <div style={{
                      padding: '8px 16px',
                      borderRadius: 8,
                      background: 'rgba(124, 58, 237, 0.1)',
                      color: '#8B7AA0',
                      fontSize: 13,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}>
                      <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      مقفول
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
