import { Link } from 'react-router-dom'
import { useI18n } from '../lib/i18n'
import { courseLessons, courseMinutes, courseProgress, courseStudents, isEnrolled, useStore } from '../lib/store'
import { money } from '../lib/format'
import type { Course } from '../lib/types'

export function CourseCard({ course, index }: { course: Course; index: number }) {
  const { t, L, lang } = useI18n()
  const { db, currentStudent } = useStore()
  const lessons = courseLessons(db, course.id)
  const progress = courseProgress(db, currentStudent?.id ?? null, course.id)
  const enrolled = isEnrolled(db, currentStudent?.id ?? null, course.id)
  const category = db.categories.find((c) => c.id === course.categoryId)

  return (
    <Link to={`/course/${course.slug}`} className="course-card">
      <div className="course-cover" style={{ background: course.accent }}>
        <div className="cover-top">
          <span className="cover-index">NO. {String(index + 1).padStart(2, '0')}</span>
          <span className="cover-tag">{category ? L(category.name) : ''}</span>
        </div>
        <div className="cover-glyph">{course.glyph}</div>
        <div className="cover-foot">
          <span className="cover-tag">{t(`level.${course.level}` as 'level.beginner')}</span>
          <span className="cover-tag">{lessons.length} {t('course.lessons')}</span>
        </div>
      </div>
      <div className="course-body">
        <h3 className="course-title">{L(course.title)}</h3>
        <p className="course-desc">{L(course.summary)}</p>
        <div className="course-meta">
          <span className="mono">{courseMinutes(db, course.id)} {t('course.minutes')}</span>
          <span>·</span>
          <span>{courseStudents(db, course.id)} {t('course.students')}</span>
          {enrolled && <span className="badge accent">{progress.percent}%</span>}
        </div>
        <div className="course-foot">
          <span className="price">{money(course.price, lang)}</span>
          <span className="micro micro-ink">{enrolled ? t('course.continue') : t('course.enroll')} ←</span>
        </div>
      </div>
    </Link>
  )
}
