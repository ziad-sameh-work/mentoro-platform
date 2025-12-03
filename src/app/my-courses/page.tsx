'use client';

import Link from 'next/link';
import { allCourses, courseLessons, isLessonCompleted } from '@/data/mockData';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/context/AuthContext';

export default function MyCoursesPage() {
  const { user, isLoggedIn, isLoading } = useAuth();

  // Show loading state
  if (isLoading) {
    return (
      <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
        <div style={{ maxWidth: 500, margin: '0 auto', padding: '100px 16px', textAlign: 'center' }}>
          <p style={{ color: '#8B7AA0' }}>جاري التحميل...</p>
        </div>
      </main>
    );
  }

  // Redirect to login if not logged in
  if (!isLoggedIn || !user) {
    return (
      <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
        <div style={{ maxWidth: 500, margin: '0 auto', padding: '100px 16px', textAlign: 'center' }}>
          <h1 style={{ color: '#fff', fontSize: 24, marginBottom: 16 }}>يجب تسجيل الدخول أولاً</h1>
          <p style={{ color: '#8B7AA0', marginBottom: 24 }}>سجل دخولك عشان تقدر تشوف كورساتك</p>
          <Link href={ROUTES.LOGIN}>
            <Button variant="primary">تسجيل الدخول</Button>
          </Link>
        </div>
      </main>
    );
  }

  const enrolledCourses = allCourses.filter(c => user.enrolledCourses.includes(c.id));

  return (
    <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(24px, 4vw, 40px) 16px' }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ color: '#fff', fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700, marginBottom: 8 }}>
            كورساتي
          </h1>
          <p style={{ color: '#8B7AA0', fontSize: 15 }}>
            الكورسات اللي انت مشترك فيها ({enrolledCourses.length} كورس)
          </p>
        </div>

        {enrolledCourses.length === 0 ? (
          <div style={{
            background: 'rgba(26, 19, 51, 0.6)',
            border: '1px solid rgba(124, 58, 237, 0.15)',
            borderRadius: 20,
            padding: '60px 20px',
            textAlign: 'center',
          }}>
            <svg style={{ width: 64, height: 64, color: '#8B7AA0', margin: '0 auto 20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <h2 style={{ color: '#fff', fontSize: 20, fontWeight: 600, marginBottom: 8 }}>مفيش كورسات لسه</h2>
            <p style={{ color: '#8B7AA0', fontSize: 14, marginBottom: 24 }}>ابدأ رحلتك التعليمية واشترك في أول كورس</p>
            <Link href={ROUTES.COURSES}>
              <Button variant="primary">تصفح الكورسات</Button>
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
            gap: 24,
          }}>
            {enrolledCourses.map(course => {
              const lessons = courseLessons[course.id] || [];
              const completedCount = lessons.filter(l => isLessonCompleted(user.id, l.id)).length;
              const progress = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;
              const nextLesson = lessons.find(l => !isLessonCompleted(user.id, l.id) && !l.isLocked);
              const isCompleted = progress === 100;

              return (
                <div
                  key={course.id}
                  style={{
                    background: 'linear-gradient(145deg, rgba(26, 19, 51, 0.9) 0%, rgba(15, 10, 31, 0.95) 100%)',
                    border: '1px solid rgba(124, 58, 237, 0.2)',
                    borderRadius: 20,
                    overflow: 'hidden',
                  }}
                >
                  {/* Thumbnail */}
                  <div style={{
                    aspectRatio: '16/9',
                    background: `linear-gradient(135deg, rgba(${100 + course.id * 30}, 58, 237, 0.4) 0%, rgba(59, 130, 246, 0.4) 100%)`,
                    position: 'relative',
                  }}>
                    {/* Progress Badge */}
                    <div style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      background: isCompleted ? 'rgba(16, 185, 129, 0.9)' : 'rgba(124, 58, 237, 0.9)',
                      color: '#fff',
                      padding: '6px 12px',
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 600,
                    }}>
                      {isCompleted ? '✓ مكتمل' : `${progress}%`}
                    </div>

                    {/* Play Button */}
                    {nextLesson && (
                      <Link href={ROUTES.WATCH(course.id, nextLesson.id)} style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 60,
                        height: 60,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.2)',
                        backdropFilter: 'blur(4px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <svg style={{ width: 28, height: 28, color: '#fff', marginRight: -4 }} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </Link>
                    )}
                  </div>

                  {/* Content */}
                  <div style={{ padding: 20 }}>
                    {/* Category & Grade */}
                    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                      <span style={{
                        background: 'rgba(124, 58, 237, 0.2)',
                        color: '#D8B4FE',
                        padding: '4px 10px',
                        borderRadius: 12,
                        fontSize: 11,
                      }}>{course.category}</span>
                      <span style={{
                        background: 'rgba(59, 130, 246, 0.2)',
                        color: '#93C5FD',
                        padding: '4px 10px',
                        borderRadius: 12,
                        fontSize: 11,
                      }}>{course.grade}</span>
                    </div>

                    {/* Title */}
                    <h3 style={{
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 16,
                      marginBottom: 12,
                      lineHeight: 1.4,
                      minHeight: 44,
                    }}>
                      {course.title.length > 60 ? course.title.substring(0, 60) + '...' : course.title}
                    </h3>

                    {/* Instructor */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                      <div style={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontWeight: 600,
                        fontSize: 12,
                      }}>
                        {course.instructor.charAt(0)}
                      </div>
                      <span style={{ color: '#8B7AA0', fontSize: 13 }}>{course.instructor}</span>
                    </div>

                    {/* Progress Bar */}
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <span style={{ color: '#8B7AA0', fontSize: 12 }}>{completedCount} من {lessons.length} محاضرة</span>
                        <span style={{ color: '#A78BFA', fontSize: 12 }}>{progress}%</span>
                      </div>
                      <div style={{ height: 6, background: 'rgba(124, 58, 237, 0.2)', borderRadius: 3 }}>
                        <div style={{
                          height: '100%',
                          width: `${progress}%`,
                          background: isCompleted ? 'linear-gradient(90deg, #10B981, #059669)' : 'linear-gradient(90deg, #7C3AED, #3B82F6)',
                          borderRadius: 3,
                          transition: 'width 0.3s',
                        }} />
                      </div>
                    </div>

                    {/* Next Lesson */}
                    {nextLesson && (
                      <div style={{
                        background: 'rgba(124, 58, 237, 0.1)',
                        borderRadius: 10,
                        padding: 12,
                        marginBottom: 16,
                      }}>
                        <div style={{ color: '#8B7AA0', fontSize: 11, marginBottom: 4 }}>المحاضرة التالية:</div>
                        <div style={{ color: '#D8B4FE', fontSize: 13, fontWeight: 500 }}>{nextLesson.title}</div>
                      </div>
                    )}

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 10 }}>
                      {nextLesson ? (
                        <Link href={ROUTES.WATCH(course.id, nextLesson.id)} style={{ flex: 1 }}>
                          <Button variant="primary" size="sm">
                            أكمل المذاكرة
                          </Button>
                        </Link>
                      ) : (
                        <Link href={ROUTES.COURSE_DETAILS(course.id)} style={{ flex: 1 }}>
                          <Button variant="primary" size="sm">
                            {isCompleted ? 'راجع الكورس' : 'عرض الكورس'}
                          </Button>
                        </Link>
                      )}
                      <Link href={ROUTES.COURSE_DETAILS(course.id)}>
                        <button style={{
                          padding: '10px 14px',
                          borderRadius: 8,
                          background: 'rgba(124, 58, 237, 0.1)',
                          border: '1px solid rgba(124, 58, 237, 0.3)',
                          color: '#D8B4FE',
                          cursor: 'pointer',
                        }}>
                          <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
