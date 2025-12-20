import React, { useState, useRef, useEffect } from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  reference?: {
    title: string;
    link: string;
  };
}

interface BookReference {
  keywords: string[];
  response: string;
  reference: {
    title: string;
    link: string;
  };
}

const bookKnowledge: BookReference[] = [
  {
    keywords: ['ros', 'ros2', 'ros 2', 'robot operating system'],
    response: "ROS 2 is the backbone of modern robotics! It's a flexible framework that handles all the communication between different parts of your robot - think of it as the nervous system. You'll work with nodes, topics, services, and actions to build complex behaviors. The best part? It's designed for real-world deployment with better security and real-time support than ROS 1.",
    reference: {
      title: "Chapter 2: ROS 2 Architecture",
      link: "/docs/robotic-nervous-system/ros2-architecture"
    }
  },
  {
    keywords: ['urdf', 'robot model', 'robot description', 'xml robot'],
    response: "URDF is how you describe your robot's physical structure in XML format. It defines the links (rigid bodies), joints (connections), visual meshes, and collision geometry. Once you have a good URDF, you can visualize it in RViz, simulate it in Gazebo, and even use it for motion planning. It's the foundation of your digital twin!",
    reference: {
      title: "Chapter 4: URDF Robot Modeling",
      link: "/docs/robotic-nervous-system/urdf-robot-modeling"
    }
  },
  {
    keywords: ['gazebo', 'simulation', 'simulator', 'physics simulation'],
    response: "Gazebo is your go-to simulator for testing robots before touching real hardware. It provides realistic physics, sensor simulation (cameras, LiDAR, IMUs), and customizable environments. You can crash your robot a thousand times in simulation without breaking anything! It integrates seamlessly with ROS 2 through ros_gz bridges.",
    reference: {
      title: "Chapter 5: Gazebo Fundamentals",
      link: "/docs/digital-twin/gazebo-fundamentals"
    }
  },
  {
    keywords: ['python', 'rclpy', 'python ros', 'programming'],
    response: "Python with rclpy makes ROS 2 development super accessible! You can create nodes, publishers, subscribers, services, and action clients with clean, readable code. It's perfect for rapid prototyping and works great for perception and AI integration. The book walks you through building real nodes from scratch.",
    reference: {
      title: "Chapter 3: Python-Based ROS 2 Development",
      link: "/docs/robotic-nervous-system/ros2-python-development"
    }
  },
  {
    keywords: ['physical ai', 'embodied ai', 'embodied intelligence', 'intelligent robot'],
    response: "Physical AI is where intelligence meets the real world! Unlike chatbots that just process text, physical AI systems perceive through sensors, reason about their environment, and take physical actions. It's the convergence of robotics, computer vision, and machine learning - and it's revolutionizing everything from manufacturing to healthcare.",
    reference: {
      title: "Chapter 1: Introduction to Physical AI",
      link: "/docs/robotic-nervous-system/introduction-physical-ai"
    }
  },
  {
    keywords: ['isaac', 'nvidia isaac', 'isaac sim', 'omniverse'],
    response: "NVIDIA Isaac Sim is next-level simulation! Built on Omniverse, it offers photorealistic rendering, accurate physics, and synthetic data generation for training AI. It's especially powerful for perception tasks and reinforcement learning. If you're serious about training robots with AI, Isaac Sim is a game-changer.",
    reference: {
      title: "Chapter 8: NVIDIA Isaac Sim",
      link: "/docs/ai-robot-brain/nvidia-isaac-sim"
    }
  },
  {
    keywords: ['navigation', 'nav2', 'path planning', 'autonomous navigation', 'slam'],
    response: "Nav2 is the navigation stack for ROS 2 - it handles everything from mapping to path planning to obstacle avoidance. You can get your robot navigating autonomously with behavior trees, costmaps, and various planner plugins. It's modular, so you can swap components as needed for your specific use case.",
    reference: {
      title: "Chapter 10: Nav2 Path Planning",
      link: "/docs/ai-robot-brain/nav2-path-planning"
    }
  },
  {
    keywords: ['perception', 'vision', 'camera', 'lidar', 'sensor'],
    response: "Perception is how your robot sees and understands the world! Isaac ROS provides GPU-accelerated perception pipelines for tasks like object detection, depth estimation, and visual SLAM. Combined with sensors like cameras and LiDAR, you can build robots that truly understand their environment.",
    reference: {
      title: "Chapter 9: Isaac ROS Perception",
      link: "/docs/ai-robot-brain/isaac-ros-perception"
    }
  },
  {
    keywords: ['voice', 'speech', 'voice command', 'voice control', 'natural language'],
    response: "Voice-to-action systems let you control robots with natural language! The book covers integrating speech recognition, natural language understanding, and action execution. Imagine telling your robot 'grab the red cup from the table' and watching it figure out the rest. That's the power of combining LLMs with robotics.",
    reference: {
      title: "Chapter 11: Voice to Action",
      link: "/docs/vision-language-action/voice-to-action"
    }
  },
  {
    keywords: ['llm', 'large language model', 'gpt', 'cognitive', 'planning'],
    response: "LLMs are transforming how robots plan and reason! Instead of hard-coding every behavior, you can use language models for high-level task planning, common-sense reasoning, and even code generation. The book shows you how to integrate LLMs as the 'cognitive layer' of your robot's brain.",
    reference: {
      title: "Chapter 12: LLM Cognitive Planning",
      link: "/docs/vision-language-action/llm-cognitive-planning"
    }
  },
  {
    keywords: ['humanoid', 'capstone', 'project', 'autonomous'],
    response: "The capstone project brings everything together! You'll build a voice-commanded autonomous humanoid that can understand natural language, perceive its environment, plan actions, and execute them. It's the ultimate test of everything you've learned - and a seriously impressive portfolio piece.",
    reference: {
      title: "Chapter 13: Capstone - Autonomous Humanoid",
      link: "/docs/vision-language-action/capstone-autonomous-humanoid"
    }
  },
  {
    keywords: ['unity', 'game engine', 'unity simulation'],
    response: "Unity isn't just for games - it's a powerful robotics simulation platform! With the Unity Robotics Hub, you can create beautiful, interactive environments and connect them to ROS 2. It's especially great for human-robot interaction scenarios and VR/AR applications.",
    reference: {
      title: "Chapter 7: Unity Integration",
      link: "/docs/digital-twin/unity-integration"
    }
  },
  {
    keywords: ['physics', 'dynamics', 'collision', 'friction'],
    response: "Understanding physics simulation is crucial for realistic robot behavior! The book covers how simulators model rigid body dynamics, contact forces, friction, and more. Getting physics right means your simulated robot will behave like the real thing - saving you tons of debugging time.",
    reference: {
      title: "Chapter 6: Physics Simulation",
      link: "/docs/digital-twin/physics-simulation"
    }
  },
  {
    keywords: ['digital twin', 'virtual robot', 'simulation environment'],
    response: "A digital twin is a virtual replica of your physical robot and its environment. It lets you test, train, and validate before deploying to hardware. The book's Module 2 is all about building accurate digital twins using Gazebo, Unity, and Isaac Sim.",
    reference: {
      title: "Module 2: The Digital Twin",
      link: "/docs/digital-twin/"
    }
  },
  {
    keywords: ['vla', 'vision language action', 'multimodal'],
    response: "Vision-Language-Action (VLA) models are the cutting edge of robotics AI! They combine visual perception, language understanding, and action generation in a single model. Think of robots that can see a scene, understand your instructions, and figure out the motor commands - all end-to-end.",
    reference: {
      title: "Module 4: Vision-Language-Action",
      link: "/docs/vision-language-action/"
    }
  },
  {
    keywords: ['node', 'topic', 'publisher', 'subscriber', 'service', 'action'],
    response: "These are the building blocks of ROS 2! Nodes are independent processes, topics are for streaming data (pub/sub), services are for request/response, and actions are for long-running tasks with feedback. Master these concepts and you can build any robotic system.",
    reference: {
      title: "Chapter 2: ROS 2 Architecture",
      link: "/docs/robotic-nervous-system/ros2-architecture"
    }
  },
  {
    keywords: ['setup', 'install', 'installation', 'getting started', 'environment'],
    response: "Getting your development environment set up right is half the battle! The book covers installing ROS 2, setting up simulators, and configuring your workspace. There's also a cloud setup guide if you want to run heavy simulations on remote machines.",
    reference: {
      title: "Appendix: Cloud Setup Guide",
      link: "/docs/appendices/cloud-setup"
    }
  },
  {
    keywords: ['troubleshoot', 'error', 'problem', 'fix', 'debug', 'issue'],
    response: "Running into issues? Don't worry, it happens to everyone! The troubleshooting appendix covers common problems with ROS 2, Gazebo, and the various tools. Check there first - your issue might already have a solution documented.",
    reference: {
      title: "Appendix: Troubleshooting",
      link: "/docs/appendices/troubleshooting"
    }
  },
  {
    keywords: ['hardware', 'robot hardware', 'components', 'sensors', 'actuators'],
    response: "Curious about real hardware? The hardware guide covers recommended components, sensors, actuators, and compute platforms for building physical robots. From Raspberry Pi to Jetson, from servos to brushless motors - it's all there.",
    reference: {
      title: "Appendix: Hardware Guide",
      link: "/docs/appendices/hardware-guide"
    }
  },
  {
    keywords: ['cheat sheet', 'reference', 'quick reference', 'commands'],
    response: "Need a quick reference? The student resources section has cheat sheets for ROS 2 Python commands and VLA concepts. Super handy when you're in the middle of coding and need to look something up fast!",
    reference: {
      title: "Student Resources",
      link: "/docs/student-resources/ros2_python_cheat_sheet"
    }
  },
  {
    keywords: ['intro', 'introduction', 'overview', 'start', 'begin', 'course'],
    response: "Welcome to the Physical AI & Humanoid Robotics course! The intro gives you a complete overview of what you'll learn - from ROS 2 fundamentals to building autonomous humanoids. It's the perfect starting point for your robotics journey.",
    reference: {
      title: "Course Introduction",
      link: "/docs/intro"
    }
  }
];

const greetings = [
  "Hey there! 👋 I'm your Physical AI guide. What would you like to explore today?",
  "Hi! Ready to dive into robotics? Ask me anything about the book!",
  "Welcome! 🤖 I'm here to help you navigate Physical AI & Humanoid Robotics. What's on your mind?"
];

const fallbackResponses = [
  "Hmm, I'm not sure about that specific topic, but I'd love to help! Try asking about ROS 2, URDF, Gazebo, navigation, or any of the book's chapters. Or just browse the docs - there's tons of great content!",
  "That's an interesting question! While I don't have a specific answer for that, the book covers a wide range of topics. Check out the documentation sidebar for a full overview, or ask me about something like simulation, perception, or voice control!",
  "I'm still learning about that one! In the meantime, I can definitely help with topics like ROS 2 architecture, robot modeling, physics simulation, or AI integration. What sounds interesting?"
];

export default function RAGChatbot(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: greetings[Math.floor(Math.random() * greetings.length)],
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findBestMatch = (query: string): BookReference | null => {
    const lowerQuery = query.toLowerCase();
    let bestMatch: BookReference | null = null;
    let maxScore = 0;

    for (const knowledge of bookKnowledge) {
      let score = 0;
      for (const keyword of knowledge.keywords) {
        if (lowerQuery.includes(keyword.toLowerCase())) {
          score += keyword.length; // Longer matches score higher
        }
      }
      if (score > maxScore) {
        maxScore = score;
        bestMatch = knowledge;
      }
    }

    return maxScore > 0 ? bestMatch : null;
  };

  const generateResponse = (query: string): { text: string; reference?: { title: string; link: string } } => {
    const match = findBestMatch(query);
    
    if (match) {
      return {
        text: match.response,
        reference: match.reference
      };
    }

    return {
      text: fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsTyping(true);

    // Simulate thinking time for natural feel
    const thinkingTime = 800 + Math.random() * 700;
    
    setTimeout(() => {
      const response = generateResponse(currentInput);
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        sender: 'bot',
        timestamp: new Date(),
        reference: response.reference
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, thinkingTime);
  };

  const handleQuestionClick = (question: string) => {
    setInputValue(question);
    setTimeout(() => {
      const userMessage: Message = {
        id: Date.now().toString(),
        text: question,
        sender: 'user',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

      setTimeout(() => {
        const response = generateResponse(question);
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: response.text,
          sender: 'bot',
          timestamp: new Date(),
          reference: response.reference
        };
        setMessages((prev) => [...prev, botResponse]);
        setIsTyping(false);
        setInputValue('');
      }, 1000);
    }, 100);
  };

  const suggestedQuestions = [
    "What is ROS 2?",
    "How do I create a URDF model?",
    "Tell me about Gazebo simulation",
    "What's Physical AI?",
  ];

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button
        className={`${styles.chatbotToggle} ${isOpen ? styles.open : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle chatbot"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className={styles.chatbotWindow}>
          {/* Header */}
          <div className={styles.chatbotHeader}>
            <div className={styles.headerContent}>
              <div className={styles.botAvatar}>🤖</div>
              <div>
                <h3 className={styles.botName}>Book Assistant</h3>
                <p className={styles.botStatus}>
                  <span className={styles.statusDot}></span>
                  Here to help
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className={styles.chatbotMessages}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`${styles.message} ${
                  message.sender === 'user' ? styles.userMessage : styles.botMessage
                }`}
              >
                <div className={styles.messageContent}>
                  <p>{message.text}</p>
                  {message.reference && (
                    <Link 
                      to={message.reference.link} 
                      className={styles.referenceLink}
                      onClick={() => setIsOpen(false)}
                    >
                      📖 {message.reference.title}
                    </Link>
                  )}
                  <span className={styles.messageTime}>
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className={`${styles.message} ${styles.botMessage}`}>
                <div className={styles.messageContent}>
                  <div className={styles.typingIndicator}>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <div className={styles.suggestedQuestions}>
              <p className={styles.suggestedTitle}>Quick questions:</p>
              <div className={styles.questionButtons}>
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    className={styles.questionButton}
                    onClick={() => handleQuestionClick(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className={styles.chatbotInput}>
            <input
              type="text"
              placeholder="Ask about the book..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className={styles.input}
            />
            <button
              onClick={handleSendMessage}
              className={styles.sendButton}
              disabled={!inputValue.trim()}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
