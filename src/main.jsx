import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AlarmClock,
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Flag,
  FolderKanban,
  GraduationCap,
  ListChecks,
  Mail,
  Menu,
  Moon,
  Plus,
  Sparkles,
  Target,
  Trash2,
  X,
} from 'lucide-react';
import './styles.css';

const navLinks = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Features', 'features'],
  ['Services', 'services'],
  ['How It Works', 'how-it-works'],
  ['FAQ', 'faq'],
  ['Contact', 'contact'],
];

const featureCards = [
  ['Smart Task Planner', 'Organise assignments, deadlines and daily priorities.', ListChecks],
  ['Focus Session Timer', 'Use structured focus sessions with planned breaks.', AlarmClock],
  ['Study Schedule', 'Build flexible daily and weekly study routines.', CalendarDays],
  ['Goal Tracking', 'Break larger academic goals into manageable milestones.', Target],
  ['Progress Overview', 'Review completed work and weekly learning progress.', BarChart3],
  ['Gentle Reminders', 'Stay aware of important tasks without unnecessary distractions.', BellIcon],
];

const services = [
  ['Academic Planning', 'Plan courses, assignments and examination preparation.', GraduationCap],
  ['Time Management', 'Build realistic routines around available study time.', Clock3],
  ['Project Organisation', 'Divide academic projects into clear steps and deadlines.', FolderKanban],
  ['Habit Building', 'Create repeatable study habits and monitor consistency.', CheckCircle2],
];

const sampleTasks = [
  { id: 1, name: 'Review calculus problem set', category: 'Assignment', priority: 'High', completed: false },
  { id: 2, name: 'Plan database project outline', category: 'Project', priority: 'Medium', completed: false },
  { id: 3, name: 'Read two chapters before seminar', category: 'Exam', priority: 'Low', completed: true },
];

function loadStoredTasks() {
  try {
    const stored = window.localStorage.getItem('focusflow-tasks');
    if (!stored) return sampleTasks;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : sampleTasks;
  } catch {
    return sampleTasks;
  }
}

function saveStoredTasks(tasks) {
  try {
    window.localStorage.setItem('focusflow-tasks', JSON.stringify(tasks));
  } catch {
    // Keep the planner usable for this visit when browser storage is unavailable.
  }
}

function BellIcon(props) {
  return <Sparkles {...props} />;
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Header() {
  const [open, setOpen] = useState(false);

  const handleNavigate = (id) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <button className="brand" type="button" onClick={() => handleNavigate('home')} aria-label="Go to home">
          <span className="brand-mark"><BookOpenCheck size={20} /></span>
          FocusFlow
        </button>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          {navLinks.map(([label, id]) => (
            <button key={id} type="button" onClick={() => handleNavigate(id)}>
              {label}
            </button>
          ))}
          <button className="nav-cta" type="button" onClick={() => handleNavigate('planner')}>
            Start Planning
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-pad" id="home">
      <div className="hero-copy reveal">
        <span className="eyebrow"><Sparkles size={16} /> Smart Productivity for Students</span>
        <h1>Plan Smarter. Study Better. Achieve More.</h1>
        <p>
          FocusFlow helps students organise assignments, plan focused study sessions and build productive routines
          through one simple and student-friendly workspace.
        </p>
        <div className="hero-actions">
          <button className="primary-btn" type="button" onClick={() => scrollToSection('planner')}>
            Start Planning <ArrowRight size={18} />
          </button>
          <button className="secondary-btn" type="button" onClick={() => scrollToSection('features')}>
            Explore Features
          </button>
        </div>
      </div>
      <DashboardMockup />
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="dashboard-mockup reveal" aria-label="FocusFlow dashboard preview">
      <div className="mockup-topbar">
        <span></span><span></span><span></span>
      </div>
      <div className="mockup-grid">
        <article className="mock-card tasks-card">
          <div className="card-title"><ListChecks size={18} /> Today&apos;s Tasks</div>
          <label><input type="checkbox" defaultChecked /> Draft lab notes</label>
          <label><input type="checkbox" /> Read case study</label>
          <label><input type="checkbox" /> Submit outline</label>
        </article>
        <article className="mock-card timer-card">
          <div className="card-title"><AlarmClock size={18} /> Study Timer</div>
          <strong>25:00</strong>
          <span>Focus session ready</span>
        </article>
        <article className="mock-card progress-card">
          <div className="card-title"><BarChart3 size={18} /> Weekly Progress</div>
          <div className="progress-ring"><span>72%</span></div>
        </article>
        <article className="mock-card assignment-card">
          <div className="card-title"><Flag size={18} /> Upcoming Assignment</div>
          <strong>Research summary</strong>
          <span>Due Friday</span>
        </article>
      </div>
    </div>
  );
}

function About() {
  const values = [
    ['Simple Planning', 'Turn scattered work into a calm daily plan.', CalendarDays],
    ['Focused Learning', 'Protect study time with structured sessions.', Moon],
    ['Consistent Progress', 'Keep momentum visible without pressure.', BarChart3],
  ];

  return (
    <section className="section-pad split-section" id="about">
      <div className="section-intro reveal">
        <span className="section-kicker">About</span>
        <h2>Designed around student life</h2>
        <p>
          Managing classes, assignments, exams and personal goals can quickly become overwhelming. FocusFlow brings
          planning, focus and progress tracking together so students can stay organised without making productivity
          complicated.
        </p>
      </div>
      <div className="value-grid">
        {values.map(([title, text, Icon]) => (
          <article className="info-card reveal" key={title}>
            <Icon size={24} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="section-pad tinted" id="features">
      <SectionHeading kicker="Features" title="Everything needed to stay on track" />
      <div className="card-grid six-grid">
        {featureCards.map(([title, text, Icon]) => (
          <article className="feature-card reveal" key={title}>
            <div className="icon-box"><Icon size={24} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section-pad" id="services">
      <SectionHeading kicker="Services" title="Support for every stage of studying" />
      <div className="card-grid four-grid">
        {services.map(([title, text, Icon]) => (
          <article className="service-card reveal" key={title}>
            <Icon size={28} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Planner() {
  const [tasks, setTasks] = useState(loadStoredTasks);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Assignment');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    saveStoredTasks(tasks);
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    if (filter === 'Active') return tasks.filter((task) => !task.completed);
    if (filter === 'Completed') return tasks.filter((task) => task.completed);
    return tasks;
  }, [filter, tasks]);

  const addTask = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setTasks((current) => [
      { id: Date.now(), name: trimmed, category, priority, completed: false },
      ...current,
    ]);
    setName('');
  };

  return (
    <section className="section-pad planner-section" id="planner">
      <SectionHeading kicker="Planner" title="Build your study plan" />
      <div className="planner-shell reveal">
        <form className="planner-form" onSubmit={addTask}>
          <label>
            Task name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Add a study task"
              required
            />
          </label>
          <label>
            Category
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>Assignment</option>
              <option>Exam</option>
              <option>Project</option>
              <option>Personal</option>
            </select>
          </label>
          <label>
            Priority
            <select value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>
          <button className="primary-btn" type="submit"><Plus size={18} /> Add Task</button>
        </form>

        <div className="task-panel">
          <div className="filter-tabs" aria-label="Task filters">
            {['All', 'Active', 'Completed'].map((item) => (
              <button
                key={item}
                className={filter === item ? 'active' : ''}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="task-list" aria-live="polite">
            {visibleTasks.length === 0 ? (
              <p className="empty-state">No tasks match this view.</p>
            ) : (
              visibleTasks.map((task) => (
                <article className={`task-item ${task.completed ? 'done' : ''}`} key={task.id}>
                  <button
                    className="check-btn"
                    type="button"
                    aria-label={`Mark ${task.name} as ${task.completed ? 'active' : 'completed'}`}
                    onClick={() =>
                      setTasks((current) =>
                        current.map((item) =>
                          item.id === task.id ? { ...item, completed: !item.completed } : item,
                        ),
                      )
                    }
                  >
                    {task.completed && <Check size={16} />}
                  </button>
                  <div>
                    <h3>{task.name}</h3>
                    <p>{task.category} · {task.priority} priority</p>
                  </div>
                  <button
                    className="delete-btn"
                    type="button"
                    aria-label={`Delete ${task.name}`}
                    onClick={() => setTasks((current) => current.filter((item) => item.id !== task.id))}
                  >
                    <Trash2 size={18} />
                  </button>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = ['Add your priorities', 'Plan your study time', 'Complete focused sessions', 'Review your progress'];
  return (
    <section className="section-pad tinted" id="how-it-works">
      <SectionHeading kicker="Process" title="From overwhelmed to organised in four steps" />
      <div className="timeline">
        {steps.map((step, index) => (
          <article className="timeline-step reveal" key={step}>
            <span>{index + 1}</span>
            <h3>{step}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    'Clear view of priorities',
    'Better time awareness',
    'Reduced last-minute stress',
    'Flexible planning',
    'Visible progress',
    'Student-friendly experience',
  ];
  return (
    <section className="section-pad benefits-section">
      <SectionHeading kicker="Benefits" title="Built to make productivity feel manageable" />
      <div className="benefit-grid">
        {benefits.map((benefit) => (
          <div className="benefit-item reveal" key={benefit}>
            <CheckCircle2 size={20} />
            {benefit}
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    ['Computer Science Student', 'The concept feels useful for seeing assignments, project work and focused study sessions in one place.'],
    ['Design Student', 'The planner layout makes it easier to think about studio deadlines without making the page feel crowded.'],
    ['Engineering Student', 'The task filters and priority labels would help me separate urgent coursework from longer exam preparation.'],
  ];
  return (
    <section className="section-pad testimonials">
      <SectionHeading kicker="Demonstration content" title="Sample student experiences" />
      <p className="demo-note">These sample reflections are demonstration content for this conceptual website and do not represent actual users.</p>
      <div className="card-grid three-grid">
        {testimonials.map(([role, quote]) => (
          <article className="testimonial-card reveal" key={role}>
            <p>“{quote}”</p>
            <strong>{role}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    ['Is FocusFlow a real commercial platform?', 'FocusFlow is a conceptual frontend project created to demonstrate AI-assisted website development.'],
    ['Does the planner save my tasks?', 'Yes. Tasks are stored locally in your browser using localStorage, so they can remain after refreshing the page.'],
    ['Does the website require an account?', 'No. This prototype does not require registration or an account.'],
    ['Can the design work on mobile devices?', 'Yes. The interface is designed to adapt to desktop, tablet and mobile screens.'],
    ['Was this website created using AI?', 'Yes. It was created through an AI-assisted development workflow and then reviewed and customised.'],
  ];
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-pad faq-section" id="faq">
      <SectionHeading kicker="FAQ" title="Questions about the concept" />
      <div className="accordion">
        {faqs.map(([question, answer], index) => {
          const open = openIndex === index;
          return (
            <article className="faq-item reveal" key={question}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`faq-panel-${index}`}
                id={`faq-button-${index}`}
                onClick={() => setOpenIndex(open ? -1 : index)}
              >
                <span>{question}</span>
                <ChevronDown className={open ? 'rotated' : ''} size={20} />
              </button>
              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-button-${index}`}
                hidden={!open}
              >
                <p>{answer}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const update = (field) => (event) => {
    setSubmitted(false);
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const send = (event) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="section-pad contact-section" id="contact">
      <div className="contact-copy reveal">
        <span className="section-kicker">Contact</span>
        <h2>Share your productivity ideas</h2>
        <p>This conceptual project welcomes feedback about student planning and productivity experiences.</p>
        <div className="contact-email">
          <Mail size={20} />
          <span>Email: hello@focusflow.example</span>
        </div>
        <p className="demo-note">This is demonstration contact information.</p>
      </div>
      <form className="contact-form reveal" onSubmit={send}>
        <label>Name<input value={form.name} onChange={update('name')} required /></label>
        <label>Email<input type="email" value={form.email} onChange={update('email')} required /></label>
        <label>Subject<input value={form.subject} onChange={update('subject')} required /></label>
        <label>Message<textarea value={form.message} onChange={update('message')} rows="5" required /></label>
        <button className="primary-btn" type="submit">Send Message</button>
        {submitted && <p className="success-message" role="status">Thanks. Your demo message has been validated on this page.</p>}
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <button className="brand footer-brand" type="button" onClick={() => scrollToSection('home')}>
          <span className="brand-mark"><BookOpenCheck size={20} /></span>
          FocusFlow
        </button>
        <p>A conceptual student productivity platform created through an AI-assisted development workflow.</p>
      </div>
      <div>
        <h2>Quick links</h2>
        <div className="footer-links">
          {navLinks.filter(([label]) => label !== 'How It Works').map(([label, id]) => (
            <button type="button" key={id} onClick={() => scrollToSection(id)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>Created for an AI Website Generation project.</span>
        <span>© 2026 FocusFlow. All rights reserved.</span>
      </div>
    </footer>
  );
}

function SectionHeading({ kicker, title }) {
  return (
    <div className="section-heading reveal">
      <span className="section-kicker">{kicker}</span>
      <h2>{title}</h2>
    </div>
  );
}

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <Services />
        <Planner />
        <HowItWorks />
        <Benefits />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
