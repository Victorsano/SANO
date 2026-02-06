import { useEffect, useRef, useState } from "react";

import Footer from "../components/Footer";

export default function Home() {
  const [graduateCount, setGraduateCount] = useState(1);
  const [hasAnimated, setHasAnimated] = useState(false);
  const graduateRef = useRef<HTMLSpanElement | null>(null);

  const cards = [
    {
      title: "Hackathons",
      meta: "2 Upcoming",
      description:
        "Participate in exciting hackathons, build innovative projects, and win amazing prizes. Perfect for testing your skills.",
      accent: "orange",
      icon: "trophy",
    },
    {
      title: "Classes",
      meta: "12 Courses",
      description:
        "Structured courses from beginner to advanced. Learn web development, mobile apps, data science, and more.",
      accent: "blue",
      icon: "cap",
    },
    {
      title: "Alumni Network",
      meta: "500+ Members",
      description:
        "Connect with our community of 500+ alumni. Share experiences, get mentorship, and access job opportunities.",
      accent: "green",
      icon: "users",
    },
    {
      title: "Events",
      meta: "Weekly Events",
      description:
        "Tech talks, workshops, career fairs, and networking events. Stay updated with what's happening.",
      accent: "purple",
      icon: "calendar",
    },
    {
      title: "Schedules",
      meta: "Live Calendar",
      description:
        "Keep track of class schedules, holidays, and important dates with our interactive calendar.",
      accent: "teal",
      icon: "book",
    },
    {
      title: "Blog",
      meta: "New Posts",
      description:
        "Insights, tutorials, success stories, and industry updates from our instructors and alumni.",
      accent: "pink",
      icon: "chat",
    },
  ];

  const iconMap: Record<string, string> = {
    trophy: "/icons/Throphy.png",
    cap: "/icons/GRAD.png",
    users: "/icons/collab.png",
    calendar: "/icons/EVENT.png",
    book: "/icons/SCHED.png",
    chat: "/icons/BLOG.png",
  };

  const renderIcon = (name: string, label: string) => {
    const src = iconMap[name];
    if (!src) {
      return null;
    }
    return <img className="icon-img" src={src} alt={label} />;
  };

  useEffect(() => {
    const node = graduateRef.current;
    if (!node || hasAnimated) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) {
      return;
    }

    const startValue = 1;
    const endValue = 5000;
    const duration = 1400;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = Math.floor(
        startValue + (endValue - startValue) * progress
      );

      setGraduateCount(value);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [hasAnimated]);

  return (
    <div className="page">
      <header className="hero">
        <span className="pill">Everything You Need</span>
        <h1>Your Complete Learning Platform</h1>
        <p>
          From learning to landing your dream job, Codelines provides all the
          tools and community support you need to succeed.
        </p>
      </header>

      <section className="card-grid" aria-label="Learning platform features">
        {cards.map((card) => (
          <article className="card" key={card.title}>
            <div className="card-top">
              <div className={`icon-pill ${card.accent}`}>
                {renderIcon(card.icon, card.title)}
              </div>
              <span className="meta">{card.meta}</span>
            </div>
            <h2>{card.title}</h2>
            <p className="card-description">{card.description}</p>
            <button className="link" type="button">
              Learn More <span aria-hidden="true">→</span>
            </button>
          </article>
        ))}
      </section>

      <section className="schedule" aria-label="Upcoming classes and events">
        <div className="schedule-column">
          <div className="schedule-header">
            <div>
              <h2>Upcoming Classes</h2>
              <p>Start your learning journey</p>
            </div>
            <button className="view-all" type="button">
              View All <span aria-hidden="true">→</span>
            </button>
          </div>

          <article className="schedule-card">
            <div className="date-pill">
              <span className="date-month">Feb</span>
              <span className="date-day">15</span>
            </div>
            <div className="schedule-content">
              <div className="schedule-title">
                <h3>Full Stack Web Development</h3>
                <span className="tag tag-green">beginner</span>
              </div>
              <p className="schedule-meta">John Smith • Web Development</p>
              <div className="schedule-footer">
                <span>10:00 AM - 12:00 PM</span>
                <span>30 spots</span>
              </div>
            </div>
            <div className="schedule-actions">
              <span className="price">$1499</span>
              <button className="outline-button" type="button">
                Enroll
              </button>
            </div>
          </article>

          <article className="schedule-card">
            <div className="date-pill">
              <span className="date-month">Feb</span>
              <span className="date-day">20</span>
            </div>
            <div className="schedule-content">
              <div className="schedule-title">
                <h3>Advanced React Patterns</h3>
                <span className="tag tag-red">advanced</span>
              </div>
              <p className="schedule-meta">Sarah Johnson • Frontend</p>
              <div className="schedule-footer">
                <span>2:00 PM - 4:00 PM</span>
                <span>20 spots</span>
              </div>
            </div>
            <div className="schedule-actions">
              <span className="price">$899</span>
              <button className="outline-button" type="button">
                Enroll
              </button>
            </div>
          </article>

          <article className="schedule-card">
            <div className="date-pill">
              <span className="date-month">Feb</span>
              <span className="date-day">25</span>
            </div>
            <div className="schedule-content">
              <div className="schedule-title">
                <h3>Python for Data Science</h3>
                <span className="tag tag-orange">intermediate</span>
              </div>
              <p className="schedule-meta">Mike Chen • Data Science</p>
              <div className="schedule-footer">
                <span>6:00 PM - 8:00 PM</span>
                <span>25 spots</span>
              </div>
            </div>
            <div className="schedule-actions">
              <span className="price">$1299</span>
              <button className="outline-button" type="button">
                Enroll
              </button>
            </div>
          </article>
        </div>

        <div className="schedule-column">
          <div className="schedule-header">
            <div>
              <h2>Upcoming Events</h2>
              <p>Don&apos;t miss out</p>
            </div>
            <button className="view-all" type="button">
              View All <span aria-hidden="true">→</span>
            </button>
          </div>

          <article className="schedule-card">
            <div className="date-pill muted">
              <span className="date-month">Feb</span>
              <span className="date-day">10</span>
            </div>
            <div className="schedule-content">
              <div className="schedule-title">
                <h3>Tech Career Fair 2026</h3>
                <span className="tag tag-outline">Career</span>
              </div>
              <div className="schedule-footer">
                <span>10:00 AM</span>
                <span>Codelines HQ, San Francisco</span>
              </div>
            </div>
            <div className="schedule-actions">
              <button className="solid-button" type="button">
                RSVP
              </button>
            </div>
          </article>

          <article className="schedule-card">
            <div className="date-pill muted">
              <span className="date-month">Feb</span>
              <span className="date-day">18</span>
            </div>
            <div className="schedule-content">
              <div className="schedule-title">
                <h3>Alumni Networking Night</h3>
                <span className="tag tag-outline">Networking</span>
              </div>
              <div className="schedule-footer">
                <span>6:00 PM</span>
                <span>Virtual</span>
              </div>
            </div>
            <div className="schedule-actions">
              <button className="solid-button" type="button">
                RSVP
              </button>
            </div>
          </article>

          <article className="schedule-card">
            <div className="date-pill muted">
              <span className="date-month">Feb</span>
              <span className="date-day">22</span>
            </div>
            <div className="schedule-content">
              <div className="schedule-title">
                <h3>AI Workshop: ChatGPT APIs</h3>
                <span className="tag tag-outline">Workshop</span>
              </div>
              <div className="schedule-footer">
                <span>2:00 PM</span>
                <span>Online</span>
              </div>
            </div>
            <div className="schedule-actions">
              <button className="solid-button" type="button">
                RSVP
              </button>
            </div>
          </article>
        </div>
      </section>

      <section className="cta" aria-label="Career transformation">
        <div className="cta-content">
          <h2>Ready to Transform Your Career?</h2>
          <p>
            Join thousands of successful graduates who launched their tech
            careers with Codelines. Start your journey today with our
            comprehensive bootcamp programs.
          </p>
          <div className="cta-list">
            <span className="cta-item">
              <span className="cta-check" aria-hidden="true">
                ✓
              </span>
              Industry-relevant curriculum
            </span>
            <span className="cta-item">
              <span className="cta-check" aria-hidden="true">
                ✓
              </span>
              Expert instructors
            </span>
            <span className="cta-item">
              <span className="cta-check" aria-hidden="true">
                ✓
              </span>
              Hands-on projects
            </span>
            <span className="cta-item">
              <span className="cta-check" aria-hidden="true">
                ✓
              </span>
              Career support
            </span>
            <span className="cta-item">
              <span className="cta-check" aria-hidden="true">
                ✓
              </span>
              Alumni network access
            </span>
            <span className="cta-item">
              <span className="cta-check" aria-hidden="true">
                ✓
              </span>
              Lifetime course updates
            </span>
          </div>
          <div className="cta-actions">
            <button className="cta-primary" type="button">
              Get Started Free <span aria-hidden="true">→</span>
            </button>
            <button className="cta-secondary" type="button">
              Browse Classes
            </button>
          </div>
        </div>
        <div className="cta-stats">
          <div className="cta-stat">
            <span className="cta-stat-number">95%</span>
            <span className="cta-stat-label">Job Placement Rate</span>
          </div>
          <div className="cta-stat">
            <span className="cta-stat-number">$85k</span>
            <span className="cta-stat-label">Average Starting Salary</span>
          </div>
          <div className="cta-stat">
            <span
              className="cta-stat-number"
              ref={graduateRef}
              aria-live="polite"
            >
              {graduateCount.toLocaleString()}+
            </span>
            <span className="cta-stat-label">Graduates</span>
          </div>
          <div className="cta-stat">
            <span className="cta-stat-number">4.9/5</span>
            <span className="cta-stat-label">Student Rating</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
