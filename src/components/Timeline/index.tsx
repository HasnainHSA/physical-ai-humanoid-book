import React, { useState } from 'react';
import styles from './styles.module.css';

interface TimelineStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  achievements: string[];
  nextStepPreview: string;
  icon: string;
}

const timelineData: TimelineStep[] = [
  {
    step: 1,
    title: "Foundation & Core Concepts",
    subtitle: "Build Your Knowledge Base",
    description: "Start your journey by understanding the fundamental principles of Physical AI and Humanoid Robotics. Learn the essential concepts that form the backbone of intelligent embodied systems.",
    achievements: [
      "Understand AI fundamentals and machine learning basics",
      "Grasp robotics principles and kinematics",
      "Learn sensor integration and perception systems",
      "Master the basics of control systems"
    ],
    nextStepPreview: "With a solid foundation, you'll be ready to dive into practical implementations and real-world applications.",
    icon: "🎯"
  },
  {
    step: 2,
    title: "Practical Implementation",
    subtitle: "Hands-On Development",
    description: "Apply your knowledge through practical projects and real-world scenarios. Build actual systems and see your learning come to life.",
    achievements: [
      "Develop your first autonomous navigation system",
      "Implement computer vision for object recognition",
      "Create motion planning algorithms",
      "Build sensor fusion pipelines"
    ],
    nextStepPreview: "You'll gain confidence in building complex systems and be prepared for advanced topics.",
    icon: "🛠️"
  },
  {
    step: 3,
    title: "Advanced Techniques",
    subtitle: "Master Complex Systems",
    description: "Explore cutting-edge techniques in deep learning, reinforcement learning, and advanced control strategies for humanoid robots.",
    achievements: [
      "Implement deep reinforcement learning for robot control",
      "Master advanced perception with neural networks",
      "Design complex behavior planning systems",
      "Optimize real-time performance"
    ],
    nextStepPreview: "You'll be equipped to tackle industry-level challenges and innovative research problems.",
    icon: "🚀"
  },
  {
    step: 4,
    title: "Real-World Deployment",
    subtitle: "Production-Ready Systems",
    description: "Learn how to deploy, scale, and maintain Physical AI systems in production environments. Understand the challenges and solutions for real-world applications.",
    achievements: [
      "Deploy robots in real-world environments",
      "Implement safety and reliability measures",
      "Scale systems for commercial applications",
      "Handle edge cases and failure recovery"
    ],
    nextStepPreview: "You'll be ready to lead Physical AI projects and contribute to the future of robotics.",
    icon: "🌟"
  }
];

export default function Timeline(): React.ReactElement {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section className={styles.timelineSection}>
      <div className="container">
        <div className={styles.timelineHeader}>
          <h2 className={styles.timelineTitle}>Your Learning Journey</h2>
          <p className={styles.timelineSubtitle}>
            Follow a structured path from fundamentals to mastery. Each step builds upon the previous, 
            ensuring a comprehensive understanding of Physical AI and Humanoid Robotics.
          </p>
        </div>

        <div className={styles.timelineContainer}>
          {/* Timeline Steps Navigation */}
          <div className={styles.timelineSteps}>
            {timelineData.map((item) => (
              <div
                key={item.step}
                className={`${styles.timelineStepButton} ${
                  activeStep === item.step ? styles.active : ''
                }`}
                onClick={() => setActiveStep(item.step)}
              >
                <div className={styles.stepIcon}>{item.icon}</div>
                <div className={styles.stepInfo}>
                  <div className={styles.stepNumber}>Step {item.step}</div>
                  <div className={styles.stepTitle}>{item.title}</div>
                </div>
                <div className={styles.stepConnector}></div>
              </div>
            ))}
          </div>

          {/* Active Step Content */}
          <div className={styles.timelineContent}>
            {timelineData.map((item) => (
              <div
                key={item.step}
                className={`${styles.stepContent} ${
                  activeStep === item.step ? styles.activeContent : ''
                }`}
              >
                <div className={styles.contentHeader}>
                  <span className={styles.contentIcon}>{item.icon}</span>
                  <div>
                    <h3 className={styles.contentTitle}>{item.title}</h3>
                    <p className={styles.contentSubtitle}>{item.subtitle}</p>
                  </div>
                </div>

                <p className={styles.contentDescription}>{item.description}</p>

                <div className={styles.achievementsSection}>
                  <h4 className={styles.achievementsTitle}>What You'll Achieve:</h4>
                  <ul className={styles.achievementsList}>
                    {item.achievements.map((achievement, index) => (
                      <li key={index} className={styles.achievementItem}>
                        <span className={styles.checkmark}>✓</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.nextStepSection}>
                  <h4 className={styles.nextStepTitle}>What's Next:</h4>
                  <p className={styles.nextStepText}>{item.nextStepPreview}</p>
                </div>

                {item.step < timelineData.length && (
                  <button
                    className={styles.nextButton}
                    onClick={() => setActiveStep(item.step + 1)}
                  >
                    Continue to Step {item.step + 1} →
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Book Potential Section */}
        <div className={styles.potentialSection}>
          <h3 className={styles.potentialTitle}>The Potential of This Book</h3>
          <div className={styles.potentialGrid}>
            <div className={styles.potentialCard}>
              <div className={styles.potentialIcon}>💼</div>
              <h4>Career Advancement</h4>
              <p>Position yourself at the forefront of one of the fastest-growing fields in technology. Physical AI engineers are in high demand across industries.</p>
            </div>
            <div className={styles.potentialCard}>
              <div className={styles.potentialIcon}>🔬</div>
              <h4>Research Excellence</h4>
              <p>Gain the knowledge to contribute to cutting-edge research in robotics, AI, and embodied intelligence.</p>
            </div>
            <div className={styles.potentialCard}>
              <div className={styles.potentialIcon}>🏗️</div>
              <h4>Build the Future</h4>
              <p>Create the next generation of intelligent robots that will transform industries from healthcare to manufacturing.</p>
            </div>
            <div className={styles.potentialCard}>
              <div className={styles.potentialIcon}>🌍</div>
              <h4>Global Impact</h4>
              <p>Develop solutions that address real-world challenges and improve lives through intelligent automation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
