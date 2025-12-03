'use client';

import { use } from 'react';
import Link from 'next/link';
import { getCourseById, getLessonsByCourseId, isUserEnrolled, isLessonCompleted } from '@/data/mockData';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/context/AuthContext';

export default function WatchPage({ params }: { params: Promise<{ courseId: string; lessonId: string }> }) {
  const { courseId, lessonId } = use(params);
  const courseIdNum = parseInt(courseId);
  const lessonIdNum = parseInt(lessonId);
  const { user, isLoggedIn, isLoading } = useAuth();
  
  const course = getCourseById(courseIdNum);
  const lessons = getLessonsByCourseId(courseIdNum);
  const currentLesson = lessons.find(l => l.id === lessonIdNum);
  const isEnrolled = user ? isUserEnrolled(user.id, courseIdNum) : false;

  // Find next and previous lessons
  const currentIndex = lessons.findIndex(l => l.id === lessonIdNum);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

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
          <p style={{ color: '#8B7AA0', marginBottom: 24 }}>سجل دخولك عشان تقدر تشاهد المحاضرات</p>
          <Link href={ROUTES.LOGIN}>
            <Button variant="primary">تسجيل الدخول</Button>
          </Link>
        </div>
      </main>
    );
  }

  if (!course || !currentLesson) {
    return (
      <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 16px', textAlign: 'center' }}>
          <h1 style={{ color: '#fff', fontSize: 24, marginBottom: 16 }}>المحاضرة غير موجودة</h1>
          <Link href={ROUTES.MY_COURSES}>
            <Button variant="primary">العودة لكورساتي</Button>
          </Link>
        </div>
      </main>
    );
  }

  if (!isEnrolled) {
    return (
      <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 16px', textAlign: 'center' }}>
          <h1 style={{ color: '#fff', fontSize: 24, marginBottom: 16 }}>أنت مش مشترك في الكورس ده</h1>
          <p style={{ color: '#8B7AA0', marginBottom: 24 }}>اشترك في الكورس عشان تقدر تشاهد المحاضرات</p>
          <Link href={ROUTES.COURSE_DETAILS(courseIdNum)}>
            <Button variant="primary">عرض الكورس</Button>
          </Link>
        </div>
      </main>
    );
  }

  const isCompleted = isLessonCompleted(user.id, lessonIdNum);
  const completedCount = lessons.filter(l => isLessonCompleted(user.id, l.id)).length;
  const progress = Math.round((completedCount / lessons.length) * 100);

  return (
    <main style={{ paddingTop: 70, minHeight: '100vh', background: '#0A0612' }}>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 70px)' }}>
        {/* Video Player Area */}
        <div style={{
          background: '#000',
          aspectRatio: '16/9',
          maxHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}>
          {/* Placeholder Video Player */}
          <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.3) 0%, rgba(59, 130, 246, 0.3) 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}>
              <svg style={{ width: 36, height: 36, color: '#fff', marginRight: -4 }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>اضغط للتشغيل</p>
          </div>

          {/* Video Controls Overlay */}
          <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
            padding: '40px 20px 20px',
          }}>
            {/* Progress Bar */}
            <div style={{ height: 4, background: 'rgba(255,255,255,0.2)', borderRadius: 2, marginBottom: 12, cursor: 'pointer' }}>
              <div style={{ height: '100%', width: '35%', background: '#7C3AED', borderRadius: 2 }} />
            </div>
            
            {/* Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <button style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 4 }}>
                  <svg style={{ width: 24, height: 24 }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </button>
                <span style={{ color: '#fff', fontSize: 13 }}>12:45 / {currentLesson.duration}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 4 }}>
                  <svg style={{ width: 20, height: 20 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </button>
                <button style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: 4 }}>
                  <svg style={{ width: 20, height: 20 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Below Video */}
        <div style={{ flex: 1, background: '#0F0A1F' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 24 }}>
              {/* Lesson Info */}
              <div style={{ flex: 1 }}>
                {/* Breadcrumb */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
                  <Link href={ROUTES.MY_COURSES} style={{ color: '#8B7AA0', fontSize: 13, textDecoration: 'none' }}>كورساتي</Link>
                  <span style={{ color: '#8B7AA0' }}>›</span>
                  <Link href={ROUTES.COURSE_DETAILS(courseIdNum)} style={{ color: '#8B7AA0', fontSize: 13, textDecoration: 'none' }}>
                    {course.title.length > 30 ? course.title.substring(0, 30) + '...' : course.title}
                  </Link>
                </div>

                {/* Lesson Title */}
                <h1 style={{ color: '#fff', fontSize: 'clamp(20px, 3vw, 26px)', fontWeight: 700, marginBottom: 12 }}>
                  {currentLesson.title}
                </h1>

                {/* Lesson Meta */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
                  <span style={{ color: '#8B7AA0', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {currentLesson.duration}
                  </span>
                  <span style={{ color: '#8B7AA0', fontSize: 14 }}>
                    المحاضرة {currentIndex + 1} من {lessons.length}
                  </span>
                  {isCompleted && (
                    <span style={{
                      background: 'rgba(16, 185, 129, 0.2)',
                      color: '#34D399',
                      padding: '4px 12px',
                      borderRadius: 12,
                      fontSize: 12,
                    }}>
                      ✓ مكتملة
                    </span>
                  )}
                </div>

                {/* Navigation Buttons */}
                <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                  {prevLesson && !prevLesson.isLocked ? (
                    <Link href={ROUTES.WATCH(courseIdNum, prevLesson.id)} style={{ flex: 1 }}>
                      <button style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: 10,
                        background: 'rgba(124, 58, 237, 0.1)',
                        border: '1px solid rgba(124, 58, 237, 0.3)',
                        color: '#D8B4FE',
                        fontSize: 14,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                      }}>
                        <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        السابقة
                      </button>
                    </Link>
                  ) : (
                    <div style={{ flex: 1 }} />
                  )}
                  
                  {nextLesson && !nextLesson.isLocked ? (
                    <Link href={ROUTES.WATCH(courseIdNum, nextLesson.id)} style={{ flex: 1 }}>
                      <button style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: 10,
                        background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
                        border: 'none',
                        color: '#fff',
                        fontSize: 14,
                        fontWeight: 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                      }}>
                        التالية
                        <svg style={{ width: 16, height: 16 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </Link>
                  ) : (
                    <Link href={ROUTES.COURSE_DETAILS(courseIdNum)} style={{ flex: 1 }}>
                      <button style={{
                        width: '100%',
                        padding: '12px 16px',
                        borderRadius: 10,
                        background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                        border: 'none',
                        color: '#fff',
                        fontSize: 14,
                        fontWeight: 500,
                        cursor: 'pointer',
                      }}>
                        إنهاء الكورس
                      </button>
                    </Link>
                  )}
                </div>

                {/* Mark as Complete */}
                {!isCompleted && (
                  <button style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: 10,
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    color: '#34D399',
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}>
                    <svg style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    تحديد كمكتملة
                  </button>
                )}
              </div>

              {/* Lessons List */}
              <div style={{
                background: 'rgba(26, 19, 51, 0.6)',
                border: '1px solid rgba(124, 58, 237, 0.15)',
                borderRadius: 16,
                padding: 16,
                maxHeight: 400,
                overflowY: 'auto',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ color: '#fff', fontSize: 16, fontWeight: 600 }}>محتوى الكورس</h3>
                  <span style={{ color: '#A78BFA', fontSize: 13 }}>{progress}%</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {lessons.map((lesson, index) => {
                    const lessonCompleted = isLessonCompleted(user.id, lesson.id);
                    const isCurrent = lesson.id === lessonIdNum;
                    const canAccess = !lesson.isLocked;

                    return (
                      <div
                        key={lesson.id}
                        style={{
                          padding: 12,
                          borderRadius: 10,
                          background: isCurrent ? 'rgba(124, 58, 237, 0.2)' : 'transparent',
                          border: isCurrent ? '1px solid rgba(124, 58, 237, 0.4)' : '1px solid transparent',
                          opacity: !canAccess ? 0.5 : 1,
                        }}
                      >
                        {canAccess ? (
                          <Link href={ROUTES.WATCH(courseIdNum, lesson.id)} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{
                              width: 28,
                              height: 28,
                              borderRadius: 6,
                              background: lessonCompleted ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)' : 'rgba(124, 58, 237, 0.2)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#fff',
                              fontSize: 11,
                              fontWeight: 600,
                              flexShrink: 0,
                            }}>
                              {lessonCompleted ? '✓' : index + 1}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ color: isCurrent ? '#fff' : '#D8B4FE', fontSize: 13, fontWeight: isCurrent ? 600 : 400 }}>
                                {lesson.title.length > 35 ? lesson.title.substring(0, 35) + '...' : lesson.title}
                              </div>
                              <div style={{ color: '#8B7AA0', fontSize: 11 }}>{lesson.duration}</div>
                            </div>
                          </Link>
                        ) : (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{
                              width: 28,
                              height: 28,
                              borderRadius: 6,
                              background: 'rgba(124, 58, 237, 0.1)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#8B7AA0',
                              fontSize: 11,
                              flexShrink: 0,
                            }}>
                              🔒
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ color: '#8B7AA0', fontSize: 13 }}>
                                {lesson.title.length > 35 ? lesson.title.substring(0, 35) + '...' : lesson.title}
                              </div>
                              <div style={{ color: '#6B5B80', fontSize: 11 }}>{lesson.duration}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
