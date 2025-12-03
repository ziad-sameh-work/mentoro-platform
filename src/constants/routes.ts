// Routes Constants
export const ROUTES = {
  // Public Routes
  HOME: '/',
  COURSES: '/courses',
  COURSE_DETAILS: (id: string | number) => `/courses/${id}`,
  TEACHERS: '/teachers',
  STORES: '/stores',
  LOGIN: '/login',
  REGISTER: '/register',

  // User Routes (requires auth)
  DASHBOARD: '/dashboard',
  MY_COURSES: '/my-courses',
  PROFILE: '/profile',
  
  // Watch Route (requires auth + enrollment)
  WATCH: (courseId: string | number, lessonId: string | number) => `/watch/${courseId}/${lessonId}`,
};

// Public Navigation Links (shown to everyone)
export const PUBLIC_NAV_LINKS = [
  { href: ROUTES.HOME, label: 'الرئيسية', icon: '🏠' },
  { href: ROUTES.COURSES, label: 'الكورسات', icon: '📚' },
  { href: ROUTES.TEACHERS, label: 'المدرسين', icon: '👨‍🏫' },
  { href: ROUTES.STORES, label: 'منافذ البيع', icon: '🏪' },
];

// Authenticated User Navigation Links (shown only when logged in)
export const AUTH_NAV_LINKS = [
  { href: ROUTES.HOME, label: 'الرئيسية', icon: '🏠' },
  { href: ROUTES.DASHBOARD, label: 'لوحة التحكم', icon: '📊' },
  { href: ROUTES.COURSES, label: 'الكورسات', icon: '📚' },
  { href: ROUTES.MY_COURSES, label: 'كورساتي', icon: '🎓' },
  { href: ROUTES.TEACHERS, label: 'المدرسين', icon: '👨‍🏫' },
  { href: ROUTES.STORES, label: 'منافذ البيع', icon: '🏪' },
];

export const USER_ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];
