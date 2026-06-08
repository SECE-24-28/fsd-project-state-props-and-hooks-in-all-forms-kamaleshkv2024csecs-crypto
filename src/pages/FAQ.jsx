import React, { useState } from 'react';

const FAQ = () => {
  const faqs = [
    {
      question: 'What skill levels do you cater to?',
      answer: 'We offer courses spanning absolute beginners to professional advanced performers. Each course outline indicates the recommended experience level. Our instructors are trained to provide variations for different speeds of learning within the same class.'
    },
    {
      question: 'Do I need a partner for Salsa or partner-based dances?',
      answer: 'No partner is required! We rotate partners frequently during class, which is a fantastic way to develop leading/following skills and meet fellow dancers. If you bring a partner and prefer to stay together, just let the instructor know.'
    },
    {
      question: 'What is the dress code or recommended attire?',
      answer: 'For Ballet, snug clothing (leotards, tights, or fitted activewear) and ballet slippers are highly recommended. For Salsa and Contemporary, loose comfortable athletic wear is best. Leather-soled or dance-specific shoes are optimal to prevent joint strain on turns.'
    },
    {
      question: 'What is your cancellation and refund policy?',
      answer: 'Applications can be canceled with full refunds up to 48 hours before the first session. Once a monthly course starts, we can issue studio credits for unused classes if notified due to medical reasons or emergencies.'
    },
    {
      question: 'Can I join a course mid-month?',
      answer: 'Yes, if there are slots available. Our admin will calculate a pro-rated fee for the remaining classes of that month. Please coordinate directly with the studio reception desk or send a contact message.'
    },
    {
      question: 'How do I track my course applications?',
      answer: 'Once you submit a course application from your student portal, our admin reviews your slot request. You can check the approval status on the course application page or in your notification dashboard.'
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div className="container animate-fade-in" style={styles.page}>
      <div className="hero-glow"></div>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.badge}>Got Questions?</span>
        <h1 style={styles.title}>Frequently Asked <span className="text-gradient">Questions</span></h1>
        <p style={styles.subtitle}>Everything you need to know about starting your dance journey with Aura</p>
      </div>

      {/* Accordion List */}
      <div style={styles.accordionContainer}>
        {faqs.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div 
              key={idx} 
              className="glass-panel" 
              style={{
                ...styles.faqItem,
                borderColor: isOpen ? 'var(--accent-gold)' : 'var(--border-light)',
              }}
            >
              <button 
                onClick={() => toggleFAQ(idx)} 
                style={styles.questionBtn}
              >
                <span style={{
                  ...styles.questionText,
                  color: isOpen ? 'var(--accent-gold)' : '#fff'
                }}>
                  {faq.question}
                </span>
                <span style={{
                  ...styles.toggleIcon,
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  color: isOpen ? 'var(--accent-gold)' : 'var(--text-secondary)'
                }}>
                  ＋
                </span>
              </button>
              
              <div style={{
                ...styles.answerWrapper,
                maxHeight: isOpen ? '200px' : '0px',
                opacity: isOpen ? 1 : 0,
              }}>
                <p style={styles.answerText}>{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA Box */}
      <div className="glass-card" style={styles.ctaBox}>
        <h3>Still have questions?</h3>
        <p style={{ color: 'var(--text-secondary)', margin: '0.5rem 0 1.5rem 0' }}>
          We are here to help. Reach out to our support staff directly through our contact channel.
        </p>
        <a href="/contact" className="btn-primary">Contact Support Team</a>
      </div>
    </div>
  );
};

const styles = {
  page: {
    paddingTop: '3rem',
    paddingBottom: '5rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  badge: {
    background: 'rgba(212, 175, 55, 0.1)',
    border: '1px solid var(--border-gold)',
    color: 'var(--accent-gold)',
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    letterSpacing: '0.05em',
  },
  title: {
    fontSize: '2.75rem',
    fontWeight: '800',
    marginTop: '1rem',
    marginBottom: '1rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
  accordionContainer: {
    maxWidth: '800px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  faqItem: {
    overflow: 'hidden',
    transition: 'var(--transition-smooth)',
  },
  questionBtn: {
    width: '100%',
    background: 'none',
    border: 'none',
    padding: '1.5rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    textAlign: 'left',
    outline: 'none',
  },
  questionText: {
    fontSize: '1.1rem',
    fontWeight: '600',
    transition: 'var(--transition-smooth)',
  },
  toggleIcon: {
    fontSize: '1.25rem',
    transition: 'var(--transition-smooth)',
    fontWeight: '300',
  },
  answerWrapper: {
    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
    overflow: 'hidden',
  },
  answerText: {
    padding: '0 2rem 1.5rem 2rem',
    color: 'var(--text-secondary)',
    fontSize: '0.975rem',
    lineHeight: '1.7',
  },
  ctaBox: {
    maxWidth: '800px',
    margin: '4rem auto 0 auto',
    textAlign: 'center',
    padding: '2.5rem !important',
  }
};

export default FAQ;
