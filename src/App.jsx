import { useState } from 'react'
import {
  Atom,
  BarChart3,
  Bot,
  ChevronRight,
  Flame,
  GraduationCap,
  Home,
  Languages,
  LayoutGrid,
  MessageCircle,
  Mic,
  Play,
  Plus,
  Search,
  Settings,
  Sigma,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  Volume2,
} from 'lucide-react'
import './App.css'

const subjects = [
  { name: 'Математика', icon: Sigma, color: '#eea7c8', lesson: 'Квадратные уравнения' },
  { name: 'Физика', icon: Atom, color: '#9bc6df', lesson: 'Законы Ньютона' },
  { name: 'Русский язык', icon: Languages, color: '#f3c97c', lesson: 'Причастный оборот' },
  { name: 'Биология', icon: Sparkles, color: '#9ed8b4', lesson: 'Строение клетки' },
]

function App() {
  const [activeSubject, setActiveSubject] = useState(subjects[0])
  const [mode, setMode] = useState('lesson')
  const [lessonStarted, setLessonStarted] = useState(false)
  const [message, setMessage] = useState('')

  const startLesson = () => setLessonStarted(true)

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={22} /></div>
          <span>Learnly</span>
        </div>

        <nav className="main-nav" aria-label="Основная навигация">
          <button className="nav-item active"><Home size={19} /><span>Главная</span></button>
          <button className="nav-item"><LayoutGrid size={19} /><span>Курс</span></button>
          <button className="nav-item"><MessageCircle size={19} /><span>Ассистент</span></button>
          <button className="nav-item"><BarChart3 size={19} /><span>Прогресс</span></button>
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item"><Settings size={19} /><span>Настройки</span></button>
          <div className="profile">
            <div className="avatar"><UserRound size={18} /></div>
            <div>
              <strong>Алина</strong>
              <small>Ученик 9 класса</small>
            </div>
          </div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Доброе утро, Алина</p>
            <h1>Чему будем учиться?</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Поиск"><Search size={20} /></button>
            <button className="streak"><Flame size={17} fill="#f58e43" /> <b>12</b><span>дней</span></button>
            <div className="top-avatar">А</div>
          </div>
        </header>

        <div className="content-grid">
          <div className="learning-column">
            <section className="subject-section">
              <div className="section-heading">
                <h2>Мои предметы</h2>
                <button>Все предметы <ChevronRight size={15} /></button>
              </div>
              <div className="subject-grid">
                {subjects.map((subject) => {
                  const Icon = subject.icon
                  return (
                    <button
                      className={`subject-card ${activeSubject.name === subject.name ? 'selected' : ''}`}
                      key={subject.name}
                      onClick={() => { setActiveSubject(subject); setLessonStarted(false) }}
                    >
                      <span className="subject-icon" style={{ background: subject.color }}>
                        <Icon size={21} />
                      </span>
                      <span>
                        <strong>{subject.name}</strong>
                        <small>{subject.lesson}</small>
                      </span>
                    </button>
                  )
                })}
                <button className="add-card" aria-label="Добавить предмет"><Plus size={20} /></button>
              </div>
            </section>

            <section className="tutor-card">
              <div className="mode-tabs">
                <button className={mode === 'lesson' ? 'active' : ''} onClick={() => setMode('lesson')}>
                  <Play size={15} fill="currentColor" /> Урок
                </button>
                <button className={mode === 'chat' ? 'active' : ''} onClick={() => setMode('chat')}>
                  <MessageCircle size={15} /> Спросить
                </button>
                <button className={mode === 'test' ? 'active' : ''} onClick={() => setMode('test')}>
                  <Target size={15} /> Проверить
                </button>
              </div>

              {lessonStarted ? (
                <div className="lesson-view">
                  <div className="lesson-info">
                    <span className="lesson-pill">Видеоурок · 8 мин</span>
                    <h2>{activeSubject.lesson}</h2>
                    <p>Разберём тему с нуля: сначала основы, затем два примера и короткая проверка.</p>
                  </div>
                  <div className="video-stage">
                    <div className="equation-board">
                      <span>x² − 5x + 6 = 0</span>
                      <span className="board-answer">D = b² − 4ac</span>
                    </div>
                    <button className="play-button" aria-label="Воспроизвести"><Play size={24} fill="currentColor" /></button>
                    <div className="video-controls">
                      <span>02:14</span>
                      <div className="timeline"><i /></div>
                      <Volume2 size={16} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="lesson-start">
                  <div className="tutor-illustration">
                    <div className="orb orb-one" />
                    <div className="orb orb-two" />
                    <div className="bot-head"><Bot size={42} /></div>
                    <div className="bot-spark">✦</div>
                  </div>
                  <div className="lesson-copy">
                    <span className="ai-label"><Sparkles size={13} /> Персональный урок ИИ</span>
                    <h2>{activeSubject.lesson}</h2>
                    <p>Я вижу пробел в теме «основы уравнений». Начнём с простого и двигайтесь в своём темпе.</p>
                    <button className="primary-button" onClick={startLesson}>
                      Начать урок <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>

          <aside className="insights-column">
            <section className="progress-card">
              <div className="section-heading">
                <h2>Мой прогресс</h2>
                <button aria-label="Подробнее"><ChevronRight size={16} /></button>
              </div>
              <div className="progress-ring">
                <svg viewBox="0 0 120 120" role="img" aria-label="Прогресс 68 процентов">
                  <circle className="ring-bg" cx="60" cy="60" r="48" />
                  <circle className="ring-value" cx="60" cy="60" r="48" />
                </svg>
                <div><strong>68%</strong><span>неделя</span></div>
              </div>
              <div className="week-bars" aria-label="Активность за неделю">
                {[55, 82, 68, 92, 48, 20, 36].map((height, index) => (
                  <div key={index}>
                    <i style={{ height: `${height}%` }} className={index === 3 ? 'today' : ''} />
                    <span>{['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][index]}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="goal-card">
              <div className="goal-icon"><Trophy size={19} /></div>
              <div>
                <span>Цель на неделю</span>
                <strong>4 из 5 уроков</strong>
              </div>
              <div className="goal-track"><i /></div>
            </section>

            <section className="chat-card">
              <div className="chat-header">
                <div className="ai-avatar"><Bot size={18} /></div>
                <div><strong>AI-репетитор</strong><span><i /> Онлайн</span></div>
              </div>
              <p>Не понял тему или есть вопрос?</p>
              <div className="chat-input">
                <input
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Напишите задание..."
                  aria-label="Вопрос AI-репетитору"
                />
                <button aria-label="Голосовой ввод"><Mic size={16} /></button>
                <button className="send-button" aria-label="Отправить" onClick={() => setMessage('')}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default App
