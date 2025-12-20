import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  mainSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System',
      link: {type: 'doc', id: 'robotic-nervous-system/index'},
      items: [
        'robotic-nervous-system/introduction-physical-ai',
        'robotic-nervous-system/ros2-architecture',
        'robotic-nervous-system/ros2-python-development',
        'robotic-nervous-system/urdf-robot-modeling',
      ],
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin',
      link: {type: 'doc', id: 'digital-twin/index'},
      items: [
        'digital-twin/gazebo-fundamentals',
        'digital-twin/physics-simulation',
        'digital-twin/unity-integration',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI Robot Brain',
      link: {type: 'doc', id: 'ai-robot-brain/index'},
      items: [
        'ai-robot-brain/nvidia-isaac-sim',
        'ai-robot-brain/isaac-ros-perception',
        'ai-robot-brain/nav2-path-planning',
      ],
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action',
      link: {type: 'doc', id: 'vision-language-action/index'},
      items: [
        'vision-language-action/voice-to-action',
        'vision-language-action/llm-cognitive-planning',
        'vision-language-action/capstone-autonomous-humanoid',
      ],
    },
    {
      type: 'category',
      label: 'Appendices',
      items: [
        'appendices/hardware-guide',
        'appendices/troubleshooting',
        'appendices/cloud-setup',
        'appendices/resources',
      ],
    },
    'glossary',
    'instructor-guide',
    {
      type: 'category',
      label: 'Student Resources',
      items: [
        'student-resources/ros2_python_cheat_sheet',
        'student-resources/vla_reference_card',
      ],
    },
    'video_embedding_instructions',
  ],
};

export default sidebars;
