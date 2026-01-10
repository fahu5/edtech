"use client";

import { supabase } from "@/lib/supabaseClient";
import { formatDateKey, getBangladeshToday, parseDateKey } from "@/lib/date";

const MS_DAY = 24 * 60 * 60 * 1000;

export type SubjectRecord = {
  id: string;
  name: string;
  class_level: string;
};

export type CourseRecord = {
  id: string;
  title: string;
  class_level: string;
  description: string | null;
  is_free: boolean;
  subject_id: string;
  subject?: { id: string; name: string } | null;
};

export type ChapterRecord = {
  id: string;
  course_id: string;
  title: string;
  order_no: number;
  is_free: boolean;
  duration_minutes: number | null;
};

export type LessonRecord = {
  id: string;
  course_id: string;
  chapter_id: string;
  title: string;
  order_no: number;
  type: "video" | "article" | "quiz";
  duration_minutes: number | null;
  quiz_question_count: number | null;
};

export type EnrollmentRecord = {
  course_id: string;
  status: "ongoing" | "completed";
};

export type PurchasedCourseRecord = {
  course_id: string;
  purchased_at: string;
};

export type LessonProgressRecord = {
  lesson_id: string;
  course_id: string;
  completed: boolean;
  progress_percent: number;
};

export type QuizAttemptRecord = {
  lesson_id: string | null;
  subject_id: string | null;
  score: number;
  created_at: string;
};

export type StudySessionRecord = {
  subject_id: string | null;
  duration_minutes: number;
  session_date: string;
};

export type CalendarEventRecord = {
  id: string;
  title: string;
  date: string;
  type: "holiday" | "exam" | "study";
  class_level: string | null;
};

export type CourseLesson = {
  id: string;
  title: string;
  type: "video" | "article" | "quiz";
  duration?: string;
  durationMinutes?: number;
  questions?: number;
};

export type CourseChapter = {
  id: string;
  title: string;
  order?: number;
  isFree?: boolean;
  durationMinutes?: number;
  lessons: CourseLesson[];
};

export type CourseData = {
  id: string;
  title: string;
  class: string;
  description: string;
  subjectId?: string;
  subjectName?: string;
  image: string;
  color: string;
  cover: string;
  status?: "ongoing" | "completed";
  isPurchased?: boolean;
  isFree?: boolean;
  chapters: CourseChapter[];
};

export type ProgressMap = Record<
  string,
  {
    completedLessons: string[];
    quizScores: Record<string, number>;
  }
>;

export type SubjectCard = {
  key: string;
  title: string;
  lessons: string;
  progress: number;
  accent: string;
};

export type PerformanceBar = {
  key: string;
  label: string;
  value: number;
};

export type UpcomingTest = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  accent: string;
};

export type DashboardStats = {
  streakDays: number;
  totalHours: number;
  averageScore: number;
  lessonsDone: number;
  lessonsTotal: number;
  weeklyActivity: boolean[];
  weeklyStudyHours: number[];
  totalPoints: number;
};

export type DashboardData = {
  classLevel: string | null;
  subjects: SubjectRecord[];
  courses: CourseData[];
  progress: ProgressMap;
  stats: DashboardStats;
  subjectCards: SubjectCard[];
  performanceBars: PerformanceBar[];
  upcomingTests: UpcomingTest[];
  calendarEvents: CalendarEventRecord[];
  studySessions: StudySessionRecord[];
  enrollments: EnrollmentRecord[];
  quizAttempts: QuizAttemptRecord[];
  purchasedCourses: PurchasedCourseRecord[];
};

const SUBJECT_STYLES: Record<
  string,
  {
    accent: string;
    cover: string;
    color: string;
    image: string;
  }
> = {
  mathematics: {
    accent: "bg-blue-500",
    cover: "from-indigo-600 via-blue-500 to-indigo-700",
    color: "primary",
    image: "bg-blue-100",
  },
  science: {
    accent: "bg-emerald-500",
    cover: "from-emerald-600 via-emerald-500 to-emerald-700",
    color: "secondary",
    image: "bg-emerald-100",
  },
  english: {
    accent: "bg-fuchsia-500",
    cover: "from-fuchsia-600 via-purple-500 to-indigo-600",
    color: "secondary",
    image: "bg-fuchsia-100",
  },
  "social studies": {
    accent: "bg-orange-500",
    cover: "from-orange-600 via-amber-500 to-orange-700",
    color: "secondary",
    image: "bg-orange-100",
  },
  ict: {
    accent: "bg-slate-500",
    cover: "from-slate-600 via-slate-500 to-slate-700",
    color: "secondary",
    image: "bg-slate-100",
  },
  bangla: {
    accent: "bg-emerald-500",
    cover: "from-emerald-600 via-teal-500 to-emerald-700",
    color: "secondary",
    image: "bg-emerald-100",
  },
};

const DEFAULT_STYLE = {
  accent: "bg-blue-500",
  cover: "from-blue-600 via-blue-500 to-blue-700",
  color: "primary",
  image: "bg-blue-100",
};

export function getSubjectStyle(name?: string | null) {
  if (!name) return DEFAULT_STYLE;
  const key = name.trim().toLowerCase();
  return SUBJECT_STYLES[key] ?? DEFAULT_STYLE;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function addDays(date: Date, days: number) {
  return new Date(date.getTime() + days * MS_DAY);
}

function toDateKey(date: Date) {
  return formatDateKey(date);
}

function startOfDay(date: Date) {
  return parseDateKey(formatDateKey(date));
}

function formatMinutes(minutes: number | null) {
  if (!minutes || minutes <= 0) return undefined;
  return `${minutes} min`;
}

function calculateWeeklyActivity(sessions: StudySessionRecord[]) {
  const activity = Array(7).fill(false);
  const now = startOfDay(new Date());
  const weekStart = addDays(now, -now.getUTCDay());
  const sessionDates = new Set(sessions.map((item) => item.session_date));

  for (let i = 0; i < 7; i += 1) {
    const dateKey = toDateKey(addDays(weekStart, i));
    activity[i] = sessionDates.has(dateKey);
  }
  return activity;
}

function calculateStreakDays(sessions: StudySessionRecord[]) {
  const sessionDates = new Set(sessions.map((item) => item.session_date));
  const today = startOfDay(new Date());
  let streak = 0;

  for (let i = 0; i < 365; i += 1) {
    const dateKey = toDateKey(addDays(today, -i));
    if (sessionDates.has(dateKey)) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

function calculateWeeklyStudyHours(sessions: StudySessionRecord[]) {
  const now = startOfDay(new Date());
  const start = addDays(now, -27);
  const buckets = [0, 0, 0, 0];

  sessions.forEach((session) => {
    const date = parseDateKey(session.session_date);
    const diff = date.getTime() - start.getTime();
    const dayOffset = Math.floor(diff / MS_DAY);
    if (dayOffset < 0 || dayOffset >= 28) return;
    const weekIndex = Math.floor(dayOffset / 7);
    buckets[weekIndex] += session.duration_minutes;
  });

  return buckets.map((minutes) => Math.round((minutes / 60) * 10) / 10);
}

function calculateTotalHours(sessions: StudySessionRecord[]) {
  const totalMinutes = sessions.reduce((acc, session) => acc + session.duration_minutes, 0);
  return Math.round(totalMinutes / 60);
}

function calculateAverageScore(attempts: QuizAttemptRecord[]) {
  if (!attempts.length) return 0;
  const total = attempts.reduce((acc, attempt) => acc + attempt.score, 0);
  return Math.round(total / attempts.length);
}

function calculateTotalPoints(attempts: QuizAttemptRecord[]) {
  return Math.round(attempts.reduce((acc, attempt) => acc + attempt.score, 0));
}

function buildProgressMap(
  lessons: LessonRecord[],
  lessonProgress: LessonProgressRecord[],
  quizAttempts: QuizAttemptRecord[]
) {
  const progress: ProgressMap = {};
  const lessonToCourse = new Map<string, string>();

  lessons.forEach((lesson) => {
    lessonToCourse.set(lesson.id, lesson.course_id);
  });

  lessonProgress.forEach((item) => {
    if (!progress[item.course_id]) {
      progress[item.course_id] = { completedLessons: [], quizScores: {} };
    }
    if (item.completed) {
      progress[item.course_id].completedLessons.push(item.lesson_id);
    }
  });

  const sortedAttempts = [...quizAttempts].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  sortedAttempts.forEach((attempt) => {
    if (!attempt.lesson_id) return;
    const courseId = lessonToCourse.get(attempt.lesson_id);
    if (!courseId) return;
    if (!progress[courseId]) {
      progress[courseId] = { completedLessons: [], quizScores: {} };
    }
    progress[courseId].quizScores[attempt.lesson_id] = attempt.score;
  });

  return progress;
}

function buildCourses(
  courses: CourseRecord[],
  chapters: ChapterRecord[],
  lessons: LessonRecord[],
  enrollments: EnrollmentRecord[],
  purchasedCourses: PurchasedCourseRecord[]
) {
  const lessonsByChapter = lessons.reduce<Record<string, LessonRecord[]>>((acc, lesson) => {
    if (!acc[lesson.chapter_id]) acc[lesson.chapter_id] = [];
    acc[lesson.chapter_id].push(lesson);
    return acc;
  }, {});
  const chaptersByCourse = chapters.reduce<Record<string, ChapterRecord[]>>((acc, chapter) => {
    if (!acc[chapter.course_id]) acc[chapter.course_id] = [];
    acc[chapter.course_id].push(chapter);
    return acc;
  }, {});
  const enrollmentMap = new Map(enrollments.map((enrollment) => [enrollment.course_id, enrollment.status]));
  const purchasedSet = new Set(purchasedCourses.map((item) => item.course_id));

  return courses.map((course) => {
    const subjectName = course.subject?.name ?? "";
    const style = getSubjectStyle(subjectName || course.title);
    const courseChapters = (chaptersByCourse[course.id] ?? []).sort((a, b) => a.order_no - b.order_no);
    const isFree = course.is_free ?? false;
    const isPurchased = purchasedSet.has(course.id) || isFree;
    const resolvedChapters = courseChapters.length
      ? courseChapters
      : [
        {
          id: `${course.id}-chapter-1`,
          course_id: course.id,
          title: "Chapter 1",
          order_no: 1,
          is_free: true,
          duration_minutes: null,
        } satisfies ChapterRecord,
      ];
    const chapterData: CourseChapter[] = resolvedChapters.map((chapter) => {
      const chapterLessons = (lessonsByChapter[chapter.id] ?? []).sort((a, b) => a.order_no - b.order_no);
      return {
        id: chapter.id,
        title: chapter.title,
        order: chapter.order_no,
        isFree: chapter.is_free ?? false,
        durationMinutes: chapter.duration_minutes ?? undefined,
        lessons: chapterLessons.map((lesson) => ({
          id: lesson.id,
          title: lesson.title,
          type: lesson.type,
          duration: formatMinutes(lesson.duration_minutes),
          durationMinutes: lesson.duration_minutes ?? undefined,
          questions: lesson.quiz_question_count ?? undefined,
        })),
      };
    });

    return {
      id: course.id,
      title: course.title,
      class: course.class_level,
      description: course.description ?? "",
      subjectId: course.subject_id,
      subjectName,
      image: style.image,
      color: style.color,
      cover: style.cover,
      status: enrollmentMap.get(course.id),
      isPurchased,
      isFree,
      chapters: chapterData,
    } satisfies CourseData;
  });
}

function buildSubjectCards(
  subjects: SubjectRecord[],
  courses: CourseRecord[],
  lessons: LessonRecord[],
  lessonProgress: LessonProgressRecord[]
) {
  const lessonCompleted = new Set(
    lessonProgress.filter((item) => item.completed).map((item) => item.lesson_id)
  );
  const lessonsByCourse = lessons.reduce<Record<string, LessonRecord[]>>((acc, lesson) => {
    if (!acc[lesson.course_id]) acc[lesson.course_id] = [];
    acc[lesson.course_id].push(lesson);
    return acc;
  }, {});

  return subjects.map((subject) => {
    const subjectCourses = courses.filter((course) => course.subject_id === subject.id);
    const allLessons = subjectCourses.flatMap((course) => lessonsByCourse[course.id] ?? []);
    const total = allLessons.length;
    const completed = allLessons.filter((lesson) => lessonCompleted.has(lesson.id)).length;
    const progress = total ? Math.round((completed / total) * 100) : 0;
    const style = getSubjectStyle(subject.name);

    return {
      key: slugify(subject.name),
      title: subject.name,
      lessons: `${completed}/${total || 0}`,
      progress,
      accent: style.accent,
    } satisfies SubjectCard;
  });
}

function buildPerformanceBars(subjects: SubjectRecord[], attempts: QuizAttemptRecord[]) {
  const attemptsBySubject = attempts.reduce<Record<string, QuizAttemptRecord[]>>((acc, attempt) => {
    if (!attempt.subject_id) return acc;
    if (!acc[attempt.subject_id]) acc[attempt.subject_id] = [];
    acc[attempt.subject_id].push(attempt);
    return acc;
  }, {});

  return subjects.map((subject) => {
    const items = attemptsBySubject[subject.id] ?? [];
    const avg = calculateAverageScore(items);
    return {
      key: slugify(subject.name),
      label: subject.name,
      value: avg,
    } satisfies PerformanceBar;
  });
}

function buildUpcomingTests(events: CalendarEventRecord[]) {
  const today = toDateKey(new Date());
  const upcoming = events
    .filter((event) => event.type === "exam" && event.date >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  return upcoming.map((event, index) => ({
    id: event.id,
    title: event.title,
    subtitle: "Upcoming exam",
    date: event.date,
    time: "10:00 AM",
    accent:
      index === 0
        ? "bg-purple-100 text-purple-600"
        : index === 1
          ? "bg-blue-100 text-blue-600"
          : "bg-emerald-100 text-emerald-600",
  }));
}

function getLessonsTotal(courses: CourseRecord[], lessons: LessonRecord[], enrollments: EnrollmentRecord[]) {
  const lessonsByCourse = lessons.reduce<Record<string, LessonRecord[]>>((acc, lesson) => {
    if (!acc[lesson.course_id]) acc[lesson.course_id] = [];
    acc[lesson.course_id].push(lesson);
    return acc;
  }, {});

  if (enrollments.length) {
    return enrollments.reduce((acc, enrollment) => acc + (lessonsByCourse[enrollment.course_id]?.length ?? 0), 0);
  }

  return courses.reduce((acc, course) => acc + (lessonsByCourse[course.id]?.length ?? 0), 0);
}

function getLessonsDone(lessonProgress: LessonProgressRecord[], enrollments: EnrollmentRecord[]) {
  if (!lessonProgress.length) return 0;
  if (!enrollments.length) return lessonProgress.filter((item) => item.completed).length;
  const enrolledCourses = new Set(enrollments.map((item) => item.course_id));
  return lessonProgress.filter((item) => item.completed && enrolledCourses.has(item.course_id)).length;
}

const MOCK_COURSES = [
  { id: 1, title: { en: "Bangla", bn: "বাংলা" } },
  { id: 2, title: { en: "Social Science", bn: "সমাজবিজ্ঞান" } },
  { id: 3, title: { en: "English 1st Paper", bn: "ইংরেজি ১ম পত্র" } },
  { id: 4, title: { en: "English 2nd Paper", bn: "ইংরেজি ২য় পত্র" } },
  { id: 5, title: { en: "Mathematics", bn: "গণিত" } },
  { id: 6, title: { en: "ICT", bn: "তথ্য ও যোগাযোগ প্রযুক্তি" } },
  { id: 7, title: { en: "Science", bn: "বিজ্ঞান" } },
  { id: 8, title: { en: "Religion & Ethics", bn: "ধর্ম ও নৈতিক শিক্ষা" } },
  { id: 9, title: { en: "Agriculture Studies", bn: "কৃষি শিক্ষা" } },
  { id: 10, title: { en: "Fine Arts", bn: "চারু ও কারুকলা" } },
  { id: 11, title: { en: "Civics & Citizenship", bn: "পৌরনীতি ও নাগরিকতা" } },
  { id: 12, title: { en: "Geography", bn: "ভূগোল" } },
  { id: 13, title: { en: "Health & Sports", bn: "শারীরিক শিক্ষা" } },
  { id: 14, title: { en: "Music", bn: "সঙ্গীত" } },
  { id: 15, title: { en: "Drawing", bn: "অঙ্কন" } },
  { id: 16, title: { en: "Science Lab", bn: "বিজ্ঞানাগার" } },
  { id: 17, title: { en: "History", bn: "ইতিহাস" } },
  { id: 18, title: { en: "Economics", bn: "অর্থনীতি" } },
];

function generateMockChapters(courseId: string, subjectName: string): CourseChapter[] {
  const isBangla = subjectName === "Bangla" || subjectName === "বাংলা";

  if (isBangla) {
    const banglaChapters = [
      { title: "গদ্য: শুভা (Short Story: Shuvas)", lessons: ["রবীন্দ্রনাথ ঠাকুরের পরিচিতি", "গল্প পাঠ ও বিশ্লেষণ", "সৃজনশীল প্রশ্ন আলোচনা"] },
      { title: "কবিতা: বঙ্গবাণী (Poem: Bongobani)", lessons: ["কবি পরিচিতি", "কবিতা আবৃত্তি ও ব্যাখ্যা", "মূলভাব ও শব্দার্থ"] },
      { title: "গদ্য: বই পড়া (Essay: Boi Pora)", lessons: ["প্রমথ চৌধুরীর পরিচিতি", "প্রবন্ধ পাঠ", "গুরুত্বপূর্ণ অনুধাবন প্রশ্ন"] },
      { title: "কবিতা: কপোতাক্ষ নদ (Poem: Kopotakkho Nod)", lessons: ["মাইকেল মধুসূদন দত্ত", "চতুর্দশপদী কবিতার বৈশিষ্ট্য", "কবিতার বিশ্লেষণ"] },
      { title: "ব্যাকরণ: ভাষা ও বাংলা ভাষা (Grammar)", lessons: ["ভাষার সংজ্ঞা ও বৈশিষ্ট্য", "বাংলা ভাষার উদ্ভব", "সাধু ও চলিত রীতি"] }
    ];

    return banglaChapters.map((chap, i) => ({
      id: `mock-chapter-${courseId}-${i + 1}`,
      title: `${i + 1}. ${chap.title}`,
      order: i + 1,
      isFree: i < 2,
      durationMinutes: 45,
      lessons: chap.lessons.map((lessonTitle, j) => ({
        id: `mock-lesson-${courseId}-${i + 1}-${j + 1}`,
        title: lessonTitle,
        type: j === 2 ? "quiz" : "video",
        duration: j === 2 ? undefined : "15 min",
        durationMinutes: j === 2 ? 10 : 15,
        questions: j === 2 ? 5 : undefined,
      })),
    }));
  }

  const isMath = subjectName === "Mathematics" || subjectName === "Math" || subjectName === "গণিত";
  if (isMath) {
    const mathChapters = [
      { title: "Number Systems", lessons: ["Real Numbers", "Irrational Numbers", "Real Number Line Operations"] },
      { title: "Polynomials", lessons: ["Introduction to Polynomials", "Zeroes of a Polynomial", "Factorisation of Polynomials"] },
      { title: "Coordinate Geometry", lessons: ["Cartesian System", "Plotting a Point in the Plane"] },
      { title: "Linear Equations in Two Variables", lessons: ["Linear Equations", "Solution of a Linear Equation", "Graph of a Linear Equation"] },
      { title: "Lines and Angles", lessons: ["Basic Terms and Definitions", "Intersecting Lines and Non-intersecting Lines", "Pairs of Angles"] }
    ];

    return mathChapters.map((chap, i) => ({
      id: `mock-chapter-${courseId}-${i + 1}`,
      title: `Chapter ${i + 1}: ${chap.title}`,
      order: i + 1,
      isFree: i < 2,
      durationMinutes: 45,
      lessons: chap.lessons.map((lessonTitle, j) => ({
        id: `mock-lesson-${courseId}-${i + 1}-${j + 1}`,
        title: lessonTitle,
        type: j === 2 ? "quiz" : "video",
        duration: j === 2 ? undefined : "15 min",
        durationMinutes: j === 2 ? 10 : 15,
        questions: j === 2 ? 5 : undefined,
      })),
    }));
  }

  const isScience = subjectName === "Science" || subjectName === "বিজ্ঞান";
  if (isScience) {
    const scienceChapters = [
      { title: "Nutrition in Plants", lessons: ["Mode of Nutrition in Plants", "Photosynthesis", "Other Modes of Nutrition in Plants"] },
      { title: "Nutrition in Animals", lessons: ["Different Ways of Taking Food", "Digestion in Humans", "Digestion in Grass-eating Animals"] },
      { title: "Fibre to Fabric", lessons: ["Wool", "Silk", "Life History of Silk Moth"] },
      { title: "Heat", lessons: ["Hot and Cold", "Measuring Temperature", "Transfer of Heat"] },
      { title: "Acids, Bases and Salts", lessons: ["Acids and Bases", "Natural Indicators Around Us", "Neutralisation"] }
    ];

    return scienceChapters.map((chap, i) => ({
      id: `mock-chapter-${courseId}-${i + 1}`,
      title: `Chapter ${i + 1}: ${chap.title}`,
      order: i + 1,
      isFree: i < 2,
      durationMinutes: 45,
      lessons: chap.lessons.map((lessonTitle, j) => ({
        id: `mock-lesson-${courseId}-${i + 1}-${j + 1}`,
        title: lessonTitle,
        type: j === 2 ? "quiz" : "video",
        duration: j === 2 ? undefined : "15 min",
        durationMinutes: j === 2 ? 10 : 15,
        questions: j === 2 ? 5 : undefined,
      })),
    }));
  }

  return Array.from({ length: 5 }).map((_, i) => ({
    id: `mock-chapter-${courseId}-${i + 1}`,
    title: `Chapter ${i + 1}: Introduction to ${subjectName} Part ${i + 1}`,
    order: i + 1,
    isFree: i < 2, // First 2 chapters free
    durationMinutes: 45,
    lessons: Array.from({ length: 3 }).map((__, j) => ({
      id: `mock-lesson-${courseId}-${i + 1}-${j + 1}`,
      title: `Lesson ${j + 1}: Key Concept ${j + 1}`,
      type: j === 2 ? "quiz" : "video",
      duration: j === 2 ? undefined : "15 min",
      durationMinutes: j === 2 ? 10 : 15,
      questions: j === 2 ? 5 : undefined,
    })),
  }));
}

export async function fetchDashboardData(userId: string, classLevel?: string | null): Promise<DashboardData> {
  let resolvedClassLevel = classLevel ?? null;

  const { data: profileData, error: profileError } = await supabase
    .from("user_profiles")
    .select("class_level")
    .eq("user_id", userId)
    .maybeSingle();

  if (profileError) {
    throw new Error(profileError.message);
  }

  resolvedClassLevel = resolvedClassLevel ?? profileData?.class_level ?? null;

  // Even if no class level, we might want to return defaults, but adhering to existing logic:
  // Default to class 7 if not found, to ensure we show something
  resolvedClassLevel = resolvedClassLevel ?? "7";



  const { data: subjects, error: subjectsError } = await supabase
    .from("subjects")
    .select("id,name,class_level")
    .eq("class_level", resolvedClassLevel);
  if (subjectsError) {
    console.warn("Error fetching subjects:", subjectsError.message);
  }

  const { data: courses, error: coursesError } = await supabase
    .from("courses")
    .select("id,title,class_level,description,is_free,subject_id,subject:subjects(id,name)")
    .eq("class_level", resolvedClassLevel);
  if (coursesError) {
    console.warn("Error fetching courses:", coursesError.message);
  }

  const courseIds = (courses ?? []).map((course) => course.id);

  const { data: chapters, error: chapterError } = courseIds.length
    ? await supabase
      .from("chapters")
      .select("id,course_id,title,order_no,is_free,duration_minutes")
      .in("course_id", courseIds)
      .order("order_no", { ascending: true })
    : { data: [], error: null };
  if (chapterError) {
    console.warn("Error fetching chapters:", chapterError.message);
  }

  const { data: lessons, error: lessonsError } = courseIds.length
    ? await supabase
      .from("lessons")
      .select("id,course_id,chapter_id,title,order_no,type,duration_minutes,quiz_question_count")
      .in("course_id", courseIds)
      .order("order_no", { ascending: true })
    : { data: [], error: null };
  if (lessonsError) {
    console.warn("Error fetching lessons:", lessonsError.message);
  }

  const { data: enrollments, error: enrollmentError } = await supabase
    .from("enrollments")
    .select("course_id,status")
    .eq("user_id", userId);
  if (enrollmentError) {
    console.warn(enrollmentError.message);
  }

  const { data: purchasedCourses, error: purchaseError } = await supabase
    .from("purchased_courses")
    .select("course_id,purchased_at")
    .eq("user_id", userId);
  if (purchaseError) {
    console.warn(purchaseError.message);
  }

  const { data: lessonProgress, error: progressError } = await supabase
    .from("lesson_progress")
    .select("lesson_id,course_id,completed,progress_percent")
    .eq("user_id", userId);
  if (progressError) {
    console.warn(progressError.message);
  }

  const ninetyDaysAgo = toDateKey(addDays(startOfDay(new Date()), -90));
  const { data: quizAttempts, error: quizError } = await supabase
    .from("quiz_attempts")
    .select("lesson_id,subject_id,score,created_at")
    .eq("user_id", userId)
    .gte("created_at", `${ninetyDaysAgo}T00:00:00Z`);
  if (quizError) {
    console.warn(quizError.message);
  }

  const sixtyDaysAgo = toDateKey(addDays(startOfDay(new Date()), -60));
  const { data: studySessions, error: sessionsError } = await supabase
    .from("study_sessions")
    .select("subject_id,duration_minutes,session_date")
    .eq("user_id", userId)
    .gte("session_date", sixtyDaysAgo);
  if (sessionsError) {
    console.warn(sessionsError.message);
  }

  const now = getBangladeshToday();
  const monthStart = toDateKey(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)));
  const monthEnd = toDateKey(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0)));
  const { data: classEvents, error: classEventError } = await supabase
    .from("calendar_events")
    .select("id,title,date,type,class_level")
    .eq("class_level", resolvedClassLevel)
    .gte("date", monthStart)
    .lte("date", monthEnd);
  if (classEventError) {
    console.warn(classEventError.message);
  }

  const { data: globalEvents, error: globalEventError } = await supabase
    .from("calendar_events")
    .select("id,title,date,type,class_level")
    .is("class_level", null)
    .gte("date", monthStart)
  const calendarEvents = [...(classEvents ?? []), ...(globalEvents ?? [])];

  // Cast courses to match CourseRecord type, assuming individual subject objects are returned or we map them if needed.
  // Supabase returns array for joined resource if not 1:1 is strictly inferred or if data could be multiple.
  // Ideally, we should ensure the type matches. For now, we will assert it.
  const typedCourses = (courses ?? []).map(c => ({
    ...c,
    subject: Array.isArray(c.subject) ? c.subject[0] : c.subject
  })) as unknown as CourseRecord[];

  const progress = buildProgressMap(lessons ?? [], lessonProgress ?? [], quizAttempts ?? []);

  let coursesData = buildCourses(
    typedCourses,
    chapters ?? [],
    lessons ?? [],
    enrollments ?? [],
    purchasedCourses ?? []
  );

  // --- MOCK DATA INJECTION ---
  // Ensure every subject in MOCK_COURSES has a corresponding course in coursesData.
  // If not, we generate a mock one.
  const existingTitles = new Set(coursesData.map(c => c.title));

  const mockCoursesToAdd = MOCK_COURSES.filter(mock => {
    // Check if either English or Bangla title exists
    return !existingTitles.has(mock.title.en) && !existingTitles.has(mock.title.bn);
  }).map(mock => {
    const style = getSubjectStyle(mock.title.en);
    const mockId = `mock-course-${mock.id}`;
    return {
      id: mockId,
      title: mock.title.en, // Default to English for internal consistency or display
      class: resolvedClassLevel!,
      description: `Comprehensive course for ${mock.title.en}`,
      subjectId: `mock-subject-${mock.id}`,
      subjectName: mock.title.en,
      image: style.image,
      color: style.color,
      cover: style.cover,
      status: undefined, // Not started
      isPurchased: false,
      isFree: true, // Make mock courses free by default for exploration
      chapters: generateMockChapters(mockId, mock.title.en),
    } satisfies CourseData;
  });

  coursesData = [...coursesData, ...mockCoursesToAdd];

  // --- ENHANCE EXISTING COURSES WITH MOCK CONTENT ---
  // If a course exists (from Supabase) but has NO chapters, inject mock chapters.
  coursesData = coursesData.map(course => {
    if (!course.chapters || course.chapters.length === 0) {
      const mockDef = MOCK_COURSES.find(m => m.title.en === course.title || m.title.bn === course.title);
      if (mockDef) {
        return {
          ...course,
          chapters: generateMockChapters(course.id, mockDef.title.en) // Use the mock generation logic
        };
      }
    }
    return course;
  });
  // --------------------------------------------------
  // ---------------------------

  const subjectCards = buildSubjectCards(subjects ?? [], typedCourses, lessons ?? [], lessonProgress ?? []);
  const performanceBars = buildPerformanceBars(subjects ?? [], quizAttempts ?? []);
  const weeklyActivity = calculateWeeklyActivity(studySessions ?? []);
  const weeklyStudyHours = calculateWeeklyStudyHours(studySessions ?? []);
  const streakDays = calculateStreakDays(studySessions ?? []);
  const totalHours = calculateTotalHours(studySessions ?? []);
  const averageScore = calculateAverageScore(quizAttempts ?? []);
  const totalPoints = calculateTotalPoints(quizAttempts ?? []);
  const lessonsTotal = getLessonsTotal(typedCourses, lessons ?? [], enrollments ?? []);
  const lessonsDone = getLessonsDone(lessonProgress ?? [], enrollments ?? []);
  const upcomingTests = buildUpcomingTests(calendarEvents);

  return {
    classLevel: resolvedClassLevel,
    subjects: subjects ?? [],
    courses: coursesData,
    progress,
    stats: {
      streakDays,
      totalHours,
      averageScore,
      lessonsDone,
      lessonsTotal,
      weeklyActivity,
      weeklyStudyHours,
      totalPoints,
    },
    subjectCards,
    performanceBars,
    upcomingTests,
    calendarEvents,
    studySessions: studySessions ?? [],
    enrollments: enrollments ?? [],
    quizAttempts: quizAttempts ?? [],
    purchasedCourses: purchasedCourses ?? [],
  };
}
