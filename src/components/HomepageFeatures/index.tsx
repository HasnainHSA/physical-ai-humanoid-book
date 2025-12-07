import type {ReactNode} from 'react';
import {useState} from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

type FeatureItem = {
  icon: string;
  title: string;
  description: string;
};

const FeatureList: FeatureItem[] = [
  {
    icon: '🤖',
    title: 'AI-Powered Intelligence',
    description: 'Learn how to integrate cutting-edge AI models with physical systems, enabling robots to perceive, reason, and act in complex real-world environments.',
  },
  {
    icon: '⚡',
    title: 'Hands-On Implementation',
    description: 'Build practical projects from scratch with step-by-step guides, code examples, and best practices used by industry leaders in robotics.',
  },
  {
    icon: '🚀',
    title: 'Future-Ready Skills',
    description: 'Master the technologies shaping tomorrow—from computer vision and sensor fusion to motion planning and human-robot interaction.',
  },
];

const SliderCards = [
  { icon: '🧠', title: 'Neural Networks', description: 'Deep learning architectures for robotic perception and control' },
  { icon: '👁️', title: 'Computer Vision', description: 'Real-time object detection, tracking, and scene understanding' },
  { icon: '🎯', title: 'Motion Planning', description: 'Advanced algorithms for navigation and manipulation tasks' },
  { icon: '🔧', title: 'Hardware Integration', description: 'Seamlessly connect sensors, actuators, and computing platforms' },
  { icon: '📊', title: 'Data Processing', description: 'Efficient pipelines for sensor data fusion and analysis' },
  { icon: '🌐', title: 'Cloud Robotics', description: 'Leverage cloud computing for distributed robot intelligence' },
  { icon: '🤝', title: 'Human-Robot Interaction', description: 'Design intuitive interfaces for natural collaboration' },
  { icon: '🔒', title: 'Safety & Ethics', description: 'Build responsible AI systems with safety-first principles' },
];

const Testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Robotics Engineer at Tesla',
    avatar: 'SC',
    text: 'This book transformed my understanding of physical AI. The practical examples and clear explanations made complex concepts accessible. A must-read for anyone serious about robotics!',
    rating: 5,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'AI Research Lead at Boston Dynamics',
    avatar: 'MR',
    text: 'Finally, a comprehensive resource that bridges the gap between AI theory and robotic implementation. The depth of coverage is impressive, and the code examples are production-ready.',
    rating: 5,
  },
  {
    name: 'Dr. Emily Watson',
    role: 'Professor of Robotics at MIT',
    avatar: 'EW',
    text: 'I recommend this book to all my students. It covers everything from fundamentals to advanced topics with clarity and precision. The best resource on physical AI available today.',
    rating: 5,
  },
];

const FAQs = [
  {
    question: 'Who is this book for?',
    answer: 'This book is designed for robotics engineers, AI developers, computer science students, and anyone interested in building intelligent physical systems. Whether you\'re a beginner or experienced professional, you\'ll find valuable insights and practical knowledge.',
  },
  {
    question: 'What prerequisites do I need?',
    answer: 'Basic programming knowledge (Python preferred) and fundamental understanding of mathematics (linear algebra, calculus) are helpful. However, we provide refreshers on key concepts and build up from foundational principles.',
  },
  {
    question: 'Do I need expensive hardware to follow along?',
    answer: 'No! While we cover real hardware implementations, most examples can be run in simulation environments. We provide guidance on both budget-friendly hardware options and professional-grade equipment.',
  },
  {
    question: 'How is this different from other robotics books?',
    answer: 'This book uniquely focuses on the intersection of modern AI and physical robotics. We emphasize practical implementation, real-world applications, and cutting-edge techniques used in industry today, not just theoretical concepts.',
  },
  {
    question: 'Is the content regularly updated?',
    answer: 'Yes! The field of physical AI evolves rapidly. We regularly update the content to reflect the latest research, tools, and best practices in humanoid robotics and embodied AI systems.',
  },
  {
    question: 'Can I use this for commercial projects?',
    answer: 'Absolutely! All code examples and techniques are provided with permissive licenses. Many readers have successfully applied these concepts in commercial robotics products and research projects.',
  },
];

function Feature({icon, title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.featureCard}>
        <span className={styles.featureIcon}>{icon}</span>
        <h3 className={styles.featureTitle}>{title}</h3>
        <p className={styles.featureDescription}>{description}</p>
      </div>
    </div>
  );
}

function InfiniteSlider() {
  const duplicatedCards = [...SliderCards, ...SliderCards];
  
  return (
    <section className={styles.sliderSection}>
      <div className={styles.sliderHeader}>
        <h2 className={styles.sliderTitle}>What You'll Master</h2>
        <p className={styles.sliderSubtitle}>Comprehensive coverage of essential topics in physical AI</p>
      </div>
      <div style={{overflow: 'hidden'}}>
        <div className={styles.sliderTrack}>
          {duplicatedCards.map((card, idx) => (
            <div key={idx} className={styles.sliderCard}>
              <span className={styles.sliderCardIcon}>{card.icon}</span>
              <h4 className={styles.sliderCardTitle}>{card.title}</h4>
              <p className={styles.sliderCardDescription}>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % Testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + Testimonials.length) % Testimonials.length);
  };

  // Generate floating developer avatars and books
  const developerAvatars = ['👨‍💻', '📚', '👩‍💻', '📖', '🧑‍💻', '📕', '👨‍🔬', '📘'];

  return (
    <section className={styles.testimonialsSection}>
      {/* Floating Developer Avatars Background */}
      <div className={styles.floatingAvatars}>
        {developerAvatars.map((avatar, idx) => (
          <div key={idx} className={`${styles.floatingAvatar} ${styles[`avatar${idx + 1}`]}`}>
            {avatar}
          </div>
        ))}
      </div>

      <div className="container">
        <div className={styles.testimonialsHeader}>
          <h2 className={styles.testimonialsTitle}>What Developers Say</h2>
          <p className={styles.testimonialsSubtitle}>Trusted by engineers and researchers worldwide</p>
        </div>
        
        <div className={styles.testimonialSlider}>
          <button 
            className={styles.sliderButton + ' ' + styles.sliderButtonPrev}
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            ‹
          </button>

          <div className={styles.testimonialSliderTrack}>
            {Testimonials.map((testimonial, idx) => (
              <div 
                key={idx} 
                className={`${styles.testimonialSlide} ${idx === currentIndex ? styles.activeSlide : ''}`}
              >
                <div className={styles.testimonialCard}>
                  <div className={styles.testimonialQuote}>"</div>
                  <p className={styles.testimonialText}>{testimonial.text}</p>
                  <div className={styles.testimonialAuthor}>
                    <div className={styles.testimonialAvatar}>{testimonial.avatar}</div>
                    <div className={styles.testimonialAuthorInfo}>
                      <div className={styles.testimonialName}>{testimonial.name}</div>
                      <div className={styles.testimonialRole}>{testimonial.role}</div>
                    </div>
                    <div className={styles.testimonialRating}>
                      {'⭐'.repeat(testimonial.rating)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            className={styles.sliderButton + ' ' + styles.sliderButtonNext}
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>

        {/* Slider Dots */}
        <div className={styles.sliderDots}>
          {Testimonials.map((_, idx) => (
            <button
              key={idx}
              className={`${styles.sliderDot} ${idx === currentIndex ? styles.activeDot : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className="container">
        <div className={styles.faqHeader}>
          <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
          <p className={styles.faqSubtitle}>Everything you need to know about the book</p>
        </div>
        <div className={styles.faqContainer}>
          {FAQs.map((faq, idx) => (
            <div
              key={idx}
              className={clsx(styles.faqItem, {
                [styles.active]: activeIndex === idx,
              })}
            >
              <div className={styles.faqQuestion} onClick={() => toggleFAQ(idx)}>
                <span>{faq.question}</span>
                <span className={styles.faqIcon}>+</span>
              </div>
              <div className={styles.faqAnswer}>
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomepageFeatures({showFAQ = true, showOnlyFAQ = false}: {showFAQ?: boolean; showOnlyFAQ?: boolean}): ReactNode {
  if (showOnlyFAQ) {
    return <FAQSection />;
  }

  return (
    <>
      {/* Main Features */}
      <section className={styles.features}>
        <div className="container">
          <div className={styles.featuresHeader}>
            <h2 className={styles.featuresTitle}>Why This Book?</h2>
            <p className={styles.featuresSubtitle}>
              Everything you need to build the next generation of intelligent robots
            </p>
          </div>
          <div className="row">
            {FeatureList.map((props, idx) => (
              <Feature key={idx} {...props} />
            ))}
          </div>
        </div>
      </section>

      {/* Infinite Slider */}
      <InfiniteSlider />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* FAQ - conditionally rendered */}
      {showFAQ && <FAQSection />}
    </>
  );
}
