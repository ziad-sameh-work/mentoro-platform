// Mock Data for Development - Egyptian Educational Platform

export const teachers = [
  { id: 1, name: 'محمد صلاح', subject: 'أستاذ اللغة العربية', bio: 'خبرة أكثر من 15 سنة في تدريس اللغة العربية للثانوية العامة', coursesCount: 24, studentsCount: 5000 },
  { id: 2, name: 'د/ محمد أيمن', subject: 'أستاذ الأحياء و العلوم المتكاملة', bio: 'دكتوراه في العلوم الحيوية وخبرة 10 سنوات في التدريس', coursesCount: 18, studentsCount: 3500 },
  { id: 3, name: 'Abdelhamed Hamid', subject: 'English Teacher', bio: 'Native-level English instructor with 8 years of teaching experience', coursesCount: 12, studentsCount: 2800 },
  { id: 4, name: 'أحمد محمود', subject: 'أستاذ الرياضيات', bio: 'متخصص في الرياضيات البحتة والتطبيقية للمرحلة الثانوية', coursesCount: 20, studentsCount: 4200 },
  { id: 5, name: 'سارة حسن', subject: 'أستاذة الفيزياء', bio: 'ماجستير في الفيزياء النووية وشغف بتبسيط العلوم', coursesCount: 15, studentsCount: 3000 },
  { id: 6, name: 'كريم عبدالله', subject: 'أستاذ الكيمياء', bio: 'خبير في الكيمياء العضوية وغير العضوية للثانوية العامة', coursesCount: 16, studentsCount: 3200 },
];

export const grades = [
  { 
    id: 1, 
    name: 'الصف الأول الثانوي', 
    subjects: ['اللغة العربية - محمد صلاح 1ث', 'اللغة الألمانية', 'اللغة الإنجليزية'] 
  },
  { 
    id: 2, 
    name: 'الصف الثاني الثانوي', 
    subjects: ['اللغة العربية - محمد صلاح 2ث', 'اللغة الألمانية', 'اللغة الفرنسية'] 
  },
  { 
    id: 3, 
    name: 'الصف الثالث الثانوي', 
    subjects: ['اللغة العربية - محمد صلاح 3ث', 'اللغة الألمانية', 'اللغة الفرنسية'] 
  },
];

export const allCourses = [
  {
    id: 1,
    title: 'الشهر الثالث (محمد أيمن | العلوم المتكاملة | 1 ثانوي)',
    instructor: 'د/ محمد أيمن',
    description: 'هذا الكورس يحتوي على 4 محاضرات.',
    price: 150,
    lessonsCount: 4,
    isPinned: true,
    date: 'الثلاثاء، ٢ ديسمبر ٢٠٢٥',
    category: 'العلوم المتكاملة',
    grade: '1 ثانوي',
  },
  {
    id: 2,
    title: 'الباقة المخفضة الثانية (٣ شهور) - (محمد صلاح - لغة عربية - 3 ثانوي)',
    instructor: 'محمد صلاح',
    description: 'هذه الباقة عبارة عن اشتراك 3 شهور بسعر مخفض في مادة اللغة العربية بالإضافة إلى الامتحانات الشاملة',
    price: 435,
    lessonsCount: 12,
    isPinned: true,
    date: 'الأحد، ٣٠ نوفمبر ٢٠٢٥',
    category: 'اللغة العربية',
    grade: '3 ثانوي',
  },
  {
    id: 3,
    title: 'الشهر الرابع (محمد صلاح - لغة عربية - 3 ثانوي)',
    instructor: 'محمد صلاح',
    description: 'يتكون الشهر من 4 محاضرات - محاضرة أسبوعيًا',
    price: 170,
    lessonsCount: 4,
    isPinned: true,
    date: 'السبت، ٢٩ نوفمبر ٢٠٢٥',
    category: 'اللغة العربية',
    grade: '3 ثانوي',
  },
  {
    id: 4,
    title: 'الشهر الأول (محمد صلاح - لغة عربية - 1 ثانوي)',
    instructor: 'محمد صلاح',
    description: 'يتكون الشهر من 4 محاضرات - محاضرة أسبوعيًا',
    price: 150,
    lessonsCount: 4,
    isPinned: false,
    date: 'الخميس، ١ نوفمبر ٢٠٢٥',
    category: 'اللغة العربية',
    grade: '1 ثانوي',
  },
  {
    id: 5,
    title: 'English Grammar Basics - Grade 2',
    instructor: 'Abdelhamed Hamid',
    description: 'Learn the fundamentals of English grammar with practical exercises.',
    price: 200,
    lessonsCount: 6,
    isPinned: false,
    date: 'الأربعاء، ٢٠ نوفمبر ٢٠٢٥',
    category: 'اللغة الإنجليزية',
    grade: '2 ثانوي',
  },
  {
    id: 6,
    title: 'الشهر الثاني (محمد صلاح - لغة عربية - 2 ثانوي)',
    instructor: 'محمد صلاح',
    description: 'يتكون الشهر من 4 محاضرات - محاضرة أسبوعيًا',
    price: 160,
    lessonsCount: 4,
    isPinned: false,
    date: 'الإثنين، ١٥ نوفمبر ٢٠٢٥',
    category: 'اللغة العربية',
    grade: '2 ثانوي',
  },
];

export const featuredCourses = allCourses.slice(0, 3);

export const platformFeatures = [
  { 
    iconType: 'users', 
    title: 'هـتشارك', 
    description: 'مجموعات للمناقشة عشان تسأل وتشارك أفكارك مع زمايلك' 
  },
  { 
    iconType: 'trophy', 
    title: 'هـتنافس', 
    description: 'نظام نقط على كل حاجة بتذاكرها وهدايا للطلبة النشيطة' 
  },
  { 
    iconType: 'clipboard', 
    title: 'هـنجهزك', 
    description: 'مش محتاج تسأل هذاكر إيه النهاردة.. إحنا هنقول لك' 
  },
  { 
    iconType: 'pencil', 
    title: 'هـتدرب', 
    description: 'امتحانات إلكترونية تقدر تعيدها لحد ما تتقنها' 
  },
];

export const stats = [
  { label: 'طالب مسجل', value: '+10,000' },
  { label: 'مدرس متميز', value: '+50' },
  { label: 'كورس متاح', value: '+200' },
];

export const features = [
  { title: 'ذاكر في أي وقت' },
  { title: 'في أي مكان' },
  { title: 'امتحانات إلكترونية' },
  { title: 'مجموعات مناقشة' },
];


export const stores = [
  {
    id: 1,
    name: 'مكتبة النور',
    governorate: 'القاهرة',
    area: 'مدينة نصر',
    address: 'شارع عباس العقاد، أمام سيتي ستارز',
    phone: '01012345678',
    workingHours: '9 ص - 10 م',
  },
  {
    id: 2,
    name: 'مكتبة الأمل',
    governorate: 'القاهرة',
    area: 'المعادي',
    address: 'شارع 9، بجوار مترو المعادي',
    phone: '01123456789',
    workingHours: '10 ص - 9 م',
  },
  {
    id: 3,
    name: 'مكتبة العلم',
    governorate: 'الجيزة',
    area: 'الدقي',
    address: 'شارع التحرير، برج الأطباء',
    phone: '01234567890',
    workingHours: '9 ص - 11 م',
  },
  {
    id: 4,
    name: 'مكتبة المستقبل',
    governorate: 'الإسكندرية',
    area: 'سموحة',
    address: 'شارع فوزي معاذ، بجوار كارفور',
    phone: '01098765432',
    workingHours: '10 ص - 10 م',
  },
  {
    id: 5,
    name: 'مكتبة التفوق',
    governorate: 'الإسكندرية',
    area: 'ستانلي',
    address: 'كورنيش ستانلي، أمام فندق هيلتون',
    phone: '01187654321',
    workingHours: '9 ص - 9 م',
  },
  {
    id: 6,
    name: 'مكتبة النجاح',
    governorate: 'المنصورة',
    area: 'حي الجامعة',
    address: 'شارع الجمهورية، أمام جامعة المنصورة',
    phone: '01076543210',
    workingHours: '10 ص - 10 م',
  },
  {
    id: 7,
    name: 'مكتبة الإبداع',
    governorate: 'طنطا',
    area: 'وسط البلد',
    address: 'شارع الجيش، بجوار مسجد السيد البدوي',
    phone: '01165432109',
    workingHours: '9 ص - 10 م',
  },
  {
    id: 8,
    name: 'مكتبة الريادة',
    governorate: 'أسيوط',
    area: 'حي الوليدية',
    address: 'شارع الثورة، أمام مستشفى أسيوط الجامعي',
    phone: '01054321098',
    workingHours: '10 ص - 9 م',
  },
];

export const governorates = ['الكل', 'القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط'];

// Mock Users Data
export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  grade?: string;
  avatar: string | null;
  enrolledCourses: number[];
  completedLessons: number[];
  points: number;
  role: UserRole;
}

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'أحمد محمد علي',
    email: 'ahmed@example.com',
    phone: '01012345678',
    grade: '3 ثانوي',
    avatar: null,
    enrolledCourses: [1, 2, 3],
    completedLessons: [1, 2, 3, 5, 6],
    points: 1250,
    role: 'student',
  },
  {
    id: 2,
    name: 'سارة أحمد',
    email: 'sara@example.com',
    phone: '01123456789',
    grade: '2 ثانوي',
    avatar: null,
    enrolledCourses: [5, 6],
    completedLessons: [13, 14],
    points: 850,
    role: 'student',
  },
  {
    id: 3,
    name: 'محمد صلاح',
    email: 'teacher@example.com',
    phone: '01234567890',
    avatar: null,
    enrolledCourses: [],
    completedLessons: [],
    points: 0,
    role: 'teacher',
  },
  {
    id: 4,
    name: 'أدمن المنصة',
    email: 'admin@example.com',
    phone: '01000000000',
    avatar: null,
    enrolledCourses: [],
    completedLessons: [],
    points: 0,
    role: 'admin',
  },
];

// Current logged in user (for demo) - set to null for guest, or mockUsers[0] for logged in
// Change this to test different states:
// - null = not logged in (guest)
// - mockUsers[0] = logged in as student
// - mockUsers[2] = logged in as teacher
// - mockUsers[3] = logged in as admin
export const currentUser: User | null = mockUsers[0];

// Helper to check if user is logged in
export const isLoggedIn = () => currentUser !== null;

// Course Lessons Data
export const courseLessons: Record<number, Array<{
  id: number;
  title: string;
  duration: string;
  videoUrl: string;
  isLocked: boolean;
  order: number;
}>> = {
  1: [
    { id: 1, title: 'مقدمة في العلوم المتكاملة', duration: '45 دقيقة', videoUrl: 'https://example.com/video1', isLocked: false, order: 1 },
    { id: 2, title: 'الوحدة الأولى - الجزء الأول', duration: '60 دقيقة', videoUrl: 'https://example.com/video2', isLocked: false, order: 2 },
    { id: 3, title: 'الوحدة الأولى - الجزء الثاني', duration: '55 دقيقة', videoUrl: 'https://example.com/video3', isLocked: false, order: 3 },
    { id: 4, title: 'مراجعة وامتحان الوحدة الأولى', duration: '40 دقيقة', videoUrl: 'https://example.com/video4', isLocked: true, order: 4 },
  ],
  2: [
    { id: 5, title: 'مقدمة في النحو العربي', duration: '50 دقيقة', videoUrl: 'https://example.com/video5', isLocked: false, order: 1 },
    { id: 6, title: 'الإعراب والبناء', duration: '65 دقيقة', videoUrl: 'https://example.com/video6', isLocked: false, order: 2 },
    { id: 7, title: 'الجملة الاسمية', duration: '55 دقيقة', videoUrl: 'https://example.com/video7', isLocked: true, order: 3 },
    { id: 8, title: 'الجملة الفعلية', duration: '60 دقيقة', videoUrl: 'https://example.com/video8', isLocked: true, order: 4 },
    { id: 9, title: 'البلاغة - المقدمة', duration: '45 دقيقة', videoUrl: 'https://example.com/video9', isLocked: true, order: 5 },
    { id: 10, title: 'البلاغة - التشبيه', duration: '50 دقيقة', videoUrl: 'https://example.com/video10', isLocked: true, order: 6 },
    { id: 11, title: 'الأدب - العصر الجاهلي', duration: '55 دقيقة', videoUrl: 'https://example.com/video11', isLocked: true, order: 7 },
    { id: 12, title: 'مراجعة شاملة', duration: '70 دقيقة', videoUrl: 'https://example.com/video12', isLocked: true, order: 8 },
  ],
  3: [
    { id: 13, title: 'النحو - المنصوبات', duration: '55 دقيقة', videoUrl: 'https://example.com/video13', isLocked: false, order: 1 },
    { id: 14, title: 'النحو - المجرورات', duration: '50 دقيقة', videoUrl: 'https://example.com/video14', isLocked: false, order: 2 },
    { id: 15, title: 'البلاغة - الاستعارة', duration: '45 دقيقة', videoUrl: 'https://example.com/video15', isLocked: true, order: 3 },
    { id: 16, title: 'مراجعة الشهر', duration: '60 دقيقة', videoUrl: 'https://example.com/video16', isLocked: true, order: 4 },
  ],
  4: [
    { id: 17, title: 'أساسيات اللغة العربية', duration: '45 دقيقة', videoUrl: 'https://example.com/video17', isLocked: false, order: 1 },
    { id: 18, title: 'الحروف والحركات', duration: '40 دقيقة', videoUrl: 'https://example.com/video18', isLocked: true, order: 2 },
    { id: 19, title: 'الجملة البسيطة', duration: '50 دقيقة', videoUrl: 'https://example.com/video19', isLocked: true, order: 3 },
    { id: 20, title: 'تدريبات عملية', duration: '55 دقيقة', videoUrl: 'https://example.com/video20', isLocked: true, order: 4 },
  ],
  5: [
    { id: 21, title: 'Introduction to Grammar', duration: '40 min', videoUrl: 'https://example.com/video21', isLocked: false, order: 1 },
    { id: 22, title: 'Parts of Speech', duration: '45 min', videoUrl: 'https://example.com/video22', isLocked: false, order: 2 },
    { id: 23, title: 'Tenses - Present', duration: '50 min', videoUrl: 'https://example.com/video23', isLocked: true, order: 3 },
    { id: 24, title: 'Tenses - Past', duration: '50 min', videoUrl: 'https://example.com/video24', isLocked: true, order: 4 },
    { id: 25, title: 'Tenses - Future', duration: '45 min', videoUrl: 'https://example.com/video25', isLocked: true, order: 5 },
    { id: 26, title: 'Practice & Review', duration: '60 min', videoUrl: 'https://example.com/video26', isLocked: true, order: 6 },
  ],
  6: [
    { id: 27, title: 'مراجعة الشهر الأول', duration: '50 دقيقة', videoUrl: 'https://example.com/video27', isLocked: false, order: 1 },
    { id: 28, title: 'النحو المتقدم', duration: '55 دقيقة', videoUrl: 'https://example.com/video28', isLocked: true, order: 2 },
    { id: 29, title: 'البلاغة المتقدمة', duration: '50 دقيقة', videoUrl: 'https://example.com/video29', isLocked: true, order: 3 },
    { id: 30, title: 'امتحان شامل', duration: '60 دقيقة', videoUrl: 'https://example.com/video30', isLocked: true, order: 4 },
  ],
};

// Helper function to get course by ID
export const getCourseById = (id: number) => allCourses.find(course => course.id === id);

// Helper function to get lessons by course ID
export const getLessonsByCourseId = (courseId: number) => courseLessons[courseId] || [];

// Helper function to check if user is enrolled in a course
export const isUserEnrolled = (userId: number, courseId: number) => {
  const user = mockUsers.find(u => u.id === userId);
  return user?.enrolledCourses.includes(courseId) || false;
};

// Helper function to check if lesson is completed
export const isLessonCompleted = (userId: number, lessonId: number) => {
  const user = mockUsers.find(u => u.id === userId);
  return user?.completedLessons.includes(lessonId) || false;
};
