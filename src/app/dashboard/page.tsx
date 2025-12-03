'use client';

import Link from 'next/link';
import { allCourses, courseLessons, isLessonCompleted } from '@/data/mockData';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/context/AuthContext';

export default function DashboardPage() {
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
          <p style={{ color: '#8B7AA0', marginBottom: 24 }}>سجل دخولك عشان تقدر تشوف لوحة التحكم</p>
          <Link href={ROUTES.LOGIN}>
            <Button variant="primary">تسجيل الدخول</Button>
          </Link>
        </div>
      </main>
    );
  }

  const enrolledCourses = allCourses.filter(c => user.enrolledCourses.includes(c.id));
  
  // Calculate overall progress
  const totalLessons = enrolledCourses.reduce((acc, course) => {
    return acc + (courseLessons[course.id]?.length || 0);
  }, 0);
  const completedLessons = user.completedLessons.length;
  const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <main style={{ paddingTop: 90, minHeight: '100vh', background: '#0F0A1F' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(24px, 4vw, 40px) 16px' }}>
        {/* Welcome Header */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.2) 0%, rgba(59, 130, 246, 0.15) 100%)',
          border: '1px solid rgba(124, 58, 237, 0.3)',
          borderRadius: 20,
          padding: 'clamp(20px, 4vw, 32px)',
          marginBottom: 32,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #7C3AED 0%, #3B82F6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 700,
              fontSize: 24,
            }}>
              {user.name.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ color: '#fff', fontSize: 'clamp(20px, 4vw, 28px)', fontWeight: 700, marginBottom: 4 }}>
                أهلاً، {user.name.split(' ')[0]}! 👋
              </h1>
              <p style={{ color: '#8B7AA0', fontSize: 14 }}>
                {user.grade} • {user.points} نقطة
              </p>
            </div>
            <Link href={ROUTES.PROFILE}>
              <Button variant="outline" size="sm">الملف الشخصي</Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 16,
          marginBottom: 32,
        }}>
          <div style={{
            background: 'rgba(26, 19, 51, 0.6)',
            border: '1px solid rgba(124, 58, 237, 0.15)',
            borderRadius: 16,
            padding: 20,
            textAlign: 'center',
          }}>
            <div style={{ color: '#A78BFA', fontSize: 32, fontWeight: 800, marginBottom: 4 }}>
              {enrolledCourses.length}
            </div>
            <div style={{ color: '#8B7AA0', fontSize: 14 }}>كورس مشترك</div>
          </div>
          <div style={{
            background: 'rgba(26, 19, 51, 0.6)',
            border: '1px solid rgba(124, 58, 237, 0.15)',
            borderRadius: 16,
            padding: 20,
            textAlign: 'center',
          }}>
            <div style={{ color: '#60A5FA', fontSize: 32, fontWeight: 800, marginBottom: 4 }}>
              {completedLessons}
            </div>
            <div style={{ color: '#8B7AA0', fontSize: 14 }}>محاضرة مكتملة</div>
          </div>
          <div style={{
            background: 'rgba(26, 19, 51, 0.6)',
            border: '1px solid rgba(124, 58, 237, 0.15)',
            borderRadius: 16,
            padding: 20,
            textAlign: 'center',
          }}>
            <div style={{ color: '#34D399', fontSize: 32, fontWeight: 800, marginBottom: 4 }}>
              {overallProgress}%
            </div>
            <div style={{ color: '#8B7AA0', fontSize: 14 }}>نسبة الإنجاز</div>
          </div>
          <div style={{
            background: 'rgba(26, 19, 51, 0.6)',
            border: '1px solid rgba(124, 58, 237, 0.15)',
            borderRadius: 16,
            padding: 20,
            textAlign: 'center',
          }}>
            <div style={{ color: '#FACC15', fontSize: 32, fontWeight: 800, marginBottom: 4 }}>
              {user.points}
            </div>
            <div style={{ color: '#8B7AA0', fontSize: 14 }}>نقطة</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 24 }}>
          {/* Continue Learning */}
          <div style={{
            background: 'rgba(26, 19, 51, 0.6)',
            border: '1px solid rgba(124, 58, 237, 0.15)',
            borderRadius: 20,
            padding: 24,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ color: '#fff', fontSize: 18, fontWeight: 700 }}>أكمل المذاكرة</h2>
              <Link href={ROUTES.MY_COURSES} style={{ color: '#A78BFA', fontSize: 13, textDecoration: 'none' }}>
                عرض الكل
              </Link>
            </div>

            {enrolledCourses.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <p style={{ color: '#8B7AA0', marginBottom: 16 }}>مفيش كورسات مشترك فيها</p>
                <Link href={ROUTES.COURSES}>
                  <Button variant="primary" size="sm">تصفح الكورسات</Button>
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {enrolledCourses.slice(0, 3).map(course => {
                  const lessons = courseLessons[course.id] || [];
                  const completed = lessons.filter(l => isLessonCompleted(user.id, l.id)).length;
                  const progress = lessons.length > 0 ? Math.round((completed / lessons.length) * 100) : 0;
                  const nextLesson = lessons.find(l => !isLessonCompleted(user.id, l.id) && !l.isLocked);

                  return (
                    <Link key={course.id} href={ROUTES.COURSE_DETAILS(course.id)} style={{ textDecoration: 'none' }}>
                      <div style={{
                        background: 'rgba(124, 58, 237, 0.1)',
                        border: '1px solid rgba(124, 58, 237, 0.2)',
                        borderRadius: 12,
                        padding: 16,
                        transition: 'all 0.2s',
                      }}>
                        <div style={{ color: '#fff', fontWeight: 600, fontSize: 14, marginBottom: 8, lineHeight: 1.4 }}>
                          {course.title.length > 50 ? course.title.substring(0, 50) + '...' : course.title}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                          <span style={{ color: '#8B7AA0', fontSize: 12 }}>{completed}/{lessons.length} محاضرة</span>
                          <span style={{ color: '#A78BFA', fontSize: 12 }}>{progress}%</span>
                        </div>
                        <div style={{ height: 4, background: 'rgba(124, 58, 237, 0.2)', borderRadius: 2 }}>
                          <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, #7C3AED, #3B82F6)', borderRadius: 2 }} />
                        </div>
                        {nextLesson && (
                          <div style={{ marginTop: 8, color: '#8B7AA0', fontSize: 11 }}>
                            التالي: {nextLesson.title}
                          </div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div style={{
            background: 'rgba(26, 19, 51, 0.6)',
            border: '1px solid rgba(124, 58, 237, 0.15)',
            borderRadius: 20,
            padding: 24,
          }}>
            <h2 style={{ color: '#fff', fontSize: 18, fontWeight: 700, marginBottom: 20 }}>إجراءات سريعة</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Link href={ROUTES.COURSES} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 16,
                  background: 'rgba(124, 58, 237, 0.1)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: 12,
                  color: '#D8B4FE',
                }}>
                  <svg style={{ width: 24, height: 24 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  <span style={{ fontWeight: 500 }}>تصفح الكورسات</span>
                </div>
              </Link>

              <Link href={ROUTES.MY_COURSES} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 16,
                  background: 'rgba(124, 58, 237, 0.1)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: 12,
                  color: '#D8B4FE',
                }}>
                  <svg style={{ width: 24, height: 24 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <span style={{ fontWeight: 500 }}>كورساتي</span>
                </div>
              </Link>

              <Link href={ROUTES.TEACHERS} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 16,
                  background: 'rgba(124, 58, 237, 0.1)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: 12,
                  color: '#D8B4FE',
                }}>
                  <svg style={{ width: 24, height: 24 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span style={{ fontWeight: 500 }}>المدرسين</span>
                </div>
              </Link>

              <Link href={ROUTES.STORES} style={{ textDecoration: 'none' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 16,
                  background: 'rgba(124, 58, 237, 0.1)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: 12,
                  color: '#D8B4FE',
                }}>
                  <svg style={{ width: 24, height: 24 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span style={{ fontWeight: 500 }}>منافذ البيع</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
