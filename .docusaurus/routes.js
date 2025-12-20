import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/physical-ai-humanoid-book/__docusaurus/debug',
    component: ComponentCreator('/physical-ai-humanoid-book/__docusaurus/debug', '0bd'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/__docusaurus/debug/config',
    component: ComponentCreator('/physical-ai-humanoid-book/__docusaurus/debug/config', 'c9a'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/__docusaurus/debug/content',
    component: ComponentCreator('/physical-ai-humanoid-book/__docusaurus/debug/content', '89c'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/__docusaurus/debug/globalData',
    component: ComponentCreator('/physical-ai-humanoid-book/__docusaurus/debug/globalData', '55f'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/__docusaurus/debug/metadata',
    component: ComponentCreator('/physical-ai-humanoid-book/__docusaurus/debug/metadata', 'b2a'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/__docusaurus/debug/registry',
    component: ComponentCreator('/physical-ai-humanoid-book/__docusaurus/debug/registry', 'ed6'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/__docusaurus/debug/routes',
    component: ComponentCreator('/physical-ai-humanoid-book/__docusaurus/debug/routes', 'fca'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog',
    component: ComponentCreator('/physical-ai-humanoid-book/blog', 'dc6'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/archive',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/archive', '9f3'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/authors',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/authors', '0e1'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/authors/all-sebastien-lorber-articles', 'ac1'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/authors/yangshun',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/authors/yangshun', '057'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/first-blog-post',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/first-blog-post', '99b'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/long-blog-post',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/long-blog-post', 'b6e'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/mdx-blog-post',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/mdx-blog-post', '3b6'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/tags',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/tags', 'ba1'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/tags/docusaurus',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/tags/docusaurus', 'fac'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/tags/facebook',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/tags/facebook', '479'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/tags/hello',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/tags/hello', '0f5'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/tags/hola',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/tags/hola', '2ff'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/blog/welcome',
    component: ComponentCreator('/physical-ai-humanoid-book/blog/welcome', 'f25'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/markdown-page',
    component: ComponentCreator('/physical-ai-humanoid-book/markdown-page', '234'),
    exact: true
  },
  {
    path: '/physical-ai-humanoid-book/docs',
    component: ComponentCreator('/physical-ai-humanoid-book/docs', '8f3'),
    routes: [
      {
        path: '/physical-ai-humanoid-book/docs',
        component: ComponentCreator('/physical-ai-humanoid-book/docs', '47f'),
        routes: [
          {
            path: '/physical-ai-humanoid-book/docs',
            component: ComponentCreator('/physical-ai-humanoid-book/docs', 'daf'),
            routes: [
              {
                path: '/physical-ai-humanoid-book/docs/ai-robot-brain/',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/ai-robot-brain/', '6dc'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/ai-robot-brain/isaac-ros-perception',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/ai-robot-brain/isaac-ros-perception', '888'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/ai-robot-brain/nav2-path-planning',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/ai-robot-brain/nav2-path-planning', '171'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/ai-robot-brain/nvidia-isaac-sim',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/ai-robot-brain/nvidia-isaac-sim', '62b'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/appendices/cloud-setup',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/appendices/cloud-setup', 'd3a'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/appendices/hardware-guide',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/appendices/hardware-guide', 'fa8'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/appendices/resources',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/appendices/resources', '20a'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/appendices/troubleshooting',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/appendices/troubleshooting', 'e9b'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/digital-twin/',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/digital-twin/', '4bc'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/digital-twin/gazebo-fundamentals',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/digital-twin/gazebo-fundamentals', 'cd3'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/digital-twin/physics-simulation',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/digital-twin/physics-simulation', 'f69'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/digital-twin/unity-integration',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/digital-twin/unity-integration', '925'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/glossary',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/glossary', '7e5'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/instructor-guide',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/instructor-guide', 'a68'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/intro',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/intro', '376'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/RAG_CHATBOT_INTEGRATION',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/RAG_CHATBOT_INTEGRATION', '4c2'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/robotic-nervous-system/',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/robotic-nervous-system/', '4b5'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/robotic-nervous-system/introduction-physical-ai',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/robotic-nervous-system/introduction-physical-ai', '9cd'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/robotic-nervous-system/ros2-architecture',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/robotic-nervous-system/ros2-architecture', 'a99'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/robotic-nervous-system/ros2-python-development',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/robotic-nervous-system/ros2-python-development', 'd94'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/robotic-nervous-system/urdf-robot-modeling',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/robotic-nervous-system/urdf-robot-modeling', '4f4'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/student-resources/ros2_python_cheat_sheet',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/student-resources/ros2_python_cheat_sheet', '60c'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/student-resources/vla_reference_card',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/student-resources/vla_reference_card', 'aed'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/tutorial-basics/congratulations', 'aeb'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/tutorial-basics/create-a-blog-post', 'a88'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/tutorial-basics/create-a-document', '530'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/tutorial-basics/create-a-page', '999'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/tutorial-basics/deploy-your-site', 'a93'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/tutorial-basics/markdown-features', 'a66'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/tutorial-extras/manage-docs-versions', 'c97'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/tutorial-extras/translate-your-site', '42e'),
                exact: true
              },
              {
                path: '/physical-ai-humanoid-book/docs/video_embedding_instructions',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/video_embedding_instructions', 'b74'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/vision-language-action/',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/vision-language-action/', '459'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/vision-language-action/capstone-autonomous-humanoid',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/vision-language-action/capstone-autonomous-humanoid', '8c8'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/vision-language-action/llm-cognitive-planning',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/vision-language-action/llm-cognitive-planning', '3b3'),
                exact: true,
                sidebar: "mainSidebar"
              },
              {
                path: '/physical-ai-humanoid-book/docs/vision-language-action/voice-to-action',
                component: ComponentCreator('/physical-ai-humanoid-book/docs/vision-language-action/voice-to-action', '41e'),
                exact: true,
                sidebar: "mainSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/physical-ai-humanoid-book/',
    component: ComponentCreator('/physical-ai-humanoid-book/', '914'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
