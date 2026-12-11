import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useI18n } from '../../lib/i18n'
import { useStore } from '../../lib/store'

export function SignIn() {
  const { t, lang } = useI18n()
  const { signInStudent, db } = useStore()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError(lang === 'ar' ? 'اكتب بريد إلكتروني صحيح.' : 'Enter a valid email.')
      return
    }
    signInStudent(name, email)
    navigate(params.get('next') || '/my')
  }

  const demo = db.students.slice(0, 3)

  return (
    <main className="page page-narrow">
      <div style={{ maxWidth: 460, margin: '40px auto 0' }}>
        <span className="micro">{t('auth.title')}</span>
        <h1 style={{ fontSize: 28, marginBlock: '8px 6px' }}>{t('auth.title')}</h1>
        <p style={{ color: 'var(--muted)', marginBottom: 22 }}>{t('auth.sub')}</p>

        <form className="card pad stack" onSubmit={submit}>
          <div className="field">
            <label htmlFor="name">{t('auth.name')}</label>
            <input
              id="name"
              className="input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={lang === 'ar' ? 'مثال: سارة أحمد' : 'e.g. Sara Ahmed'}
            />
          </div>
          <div className="field">
            <label htmlFor="email">{t('auth.email')}</label>
            <input
              id="email"
              className="input"
              type="email"
              dir="ltr"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn btn-block">
            {t('auth.go')}
          </button>
          <p className="hint">{t('auth.have')}</p>
        </form>

        <div style={{ marginTop: 22 }}>
          <span className="micro">{t('auth.demo')}</span>
          <div className="stack" style={{ marginTop: 10 }}>
            {demo.map((student) => (
              <button
                key={student.id}
                type="button"
                className="row-between card pad"
                style={{ cursor: 'pointer', textAlign: 'start' }}
                onClick={() => {
                  signInStudent(student.name, student.email)
                  navigate(params.get('next') || '/my')
                }}
              >
                <span>
                  <b style={{ fontSize: 14 }}>{student.name}</b>
                  <span className="hint" style={{ display: 'block' }} dir="ltr">
                    {student.email}
                  </span>
                </span>
                <span className="micro">→</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
