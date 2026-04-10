export const courses = [
  {
    id: 'react-fundamentals',
    slug: 'react-fundamentals',
    title: 'React Fundamentals: Build Dynamic Interfaces',
    category: 'Web Development',
    level: 'Beginner',
    price: 3999,
    duration: '6h 20m',
    thumbnail:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80',
    tags: ['React', 'Components', 'Hooks'],
    rating: 4.7,
    reviewsCount: 186,
    description:
      'Start from zero and learn how to build reusable UI with React components, hooks, and modern project structure.',
    instructor: {
      name: 'Aria Nolan',
      title: 'Senior Frontend Engineer',
      avatar:
        'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80',
      bio: 'Aria has mentored 20k+ learners and specializes in modern React architecture.',
    },
    curriculum: [
      {
        id: 'rf-sec-1',
        title: 'Getting Started with React',
        lessons: [
          {
            id: 'rf-lesson-1',
            title: 'How React Works',
            duration: '12:10',
            summary: 'Understand component trees, rendering, and JSX basics.',
            videoUrl: 'https://www.youtube.com/embed/bMknfKXIFA8',
          },
          {
            id: 'rf-lesson-2',
            title: 'Props and Component Composition',
            duration: '14:45',
            summary: 'Design reusable UIs with props and children patterns.',
            videoUrl: 'https://www.youtube.com/embed/Tn6-PIqc4UM',
          },
        ],
      },
      {
        id: 'rf-sec-2',
        title: 'Hooks and State',
        lessons: [
          {
            id: 'rf-lesson-3',
            title: 'State Management with useState',
            duration: '15:32',
            summary: 'Manage UI state and controlled inputs in real interfaces.',
            videoUrl: 'https://www.youtube.com/embed/O6P86uwfdR0',
          },
          {
            id: 'rf-lesson-4',
            title: 'Effects with useEffect',
            duration: '16:04',
            summary: 'Handle side effects, subscriptions, and lifecycle behavior.',
            videoUrl: 'https://www.youtube.com/embed/0ZJgIjIuY7U',
          },
        ],
      },
    ],
  },
  {
    id: 'tailwind-mastery',
    slug: 'tailwind-mastery',
    title: 'Tailwind CSS Mastery for Product Teams',
    category: 'UI Design',
    level: 'Intermediate',
    price: 5499,
    duration: '5h 10m',
    thumbnail:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    tags: ['Tailwind', 'Design System', 'Responsive'],
    rating: 4.8,
    reviewsCount: 114,
    description:
      'Build fast, scalable interfaces with utility-first design systems and responsive layouts.',
    instructor: {
      name: 'Mika Chen',
      title: 'UI Systems Architect',
      avatar:
        'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80',
      bio: 'Mika helps startups ship polished interfaces with Tailwind and component libraries.',
    },
    curriculum: [
      {
        id: 'tw-sec-1',
        title: 'Tailwind Essentials',
        lessons: [
          {
            id: 'tw-lesson-1',
            title: 'Utility-First Thinking',
            duration: '11:09',
            summary: 'Shift from handcrafted CSS to composable utility workflows.',
            videoUrl: 'https://www.youtube.com/embed/lCxcTsOHrjo',
          },
          {
            id: 'tw-lesson-2',
            title: 'Responsive and State Variants',
            duration: '12:52',
            summary: 'Use breakpoints, hover/focus variants, and dark mode effectively.',
            videoUrl: 'https://www.youtube.com/embed/6zIuAyLZPH0',
          },
        ],
      },
    ],
  },
  {
    id: 'ux-research-blueprint',
    slug: 'ux-research-blueprint',
    title: 'UX Research Blueprint for Designers',
    category: 'Design',
    level: 'Beginner',
    price: 0,
    duration: '3h 35m',
    thumbnail:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    tags: ['UX', 'Interviews', 'Usability'],
    rating: 4.5,
    reviewsCount: 87,
    description:
      'Learn practical UX research workflows, interview planning, and usability testing frameworks.',
    instructor: {
      name: 'Sofia Martinez',
      title: 'Lead UX Researcher',
      avatar:
        'https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?auto=format&fit=crop&w=200&q=80',
      bio: 'Sofia leads discovery research for enterprise and consumer product teams.',
    },
    curriculum: [
      {
        id: 'ux-sec-1',
        title: 'Research Foundations',
        lessons: [
          {
            id: 'ux-lesson-1',
            title: 'Research Questions and Assumptions',
            duration: '09:44',
            summary: 'Transform business goals into measurable research objectives.',
            videoUrl: 'https://www.youtube.com/embed/3Y0VJPIe8G4',
          },
          {
            id: 'ux-lesson-2',
            title: 'Running Effective User Interviews',
            duration: '10:16',
            summary: 'Create scripts and avoid bias during moderated interviews.',
            videoUrl: 'https://www.youtube.com/embed/tN8k4h6jkfE',
          },
        ],
      },
    ],
  },
  {
    id: 'javascript-problem-solving',
    slug: 'javascript-problem-solving',
    title: 'JavaScript Problem Solving and Patterns',
    category: 'Programming',
    level: 'Advanced',
    price: 6999,
    duration: '7h 05m',
    thumbnail:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
    tags: ['JavaScript', 'Algorithms', 'Patterns'],
    rating: 4.9,
    reviewsCount: 240,
    description:
      'Sharpen your JavaScript fundamentals and learn battle-tested patterns for real product scenarios.',
    instructor: {
      name: 'Dev Kapoor',
      title: 'Staff Engineer',
      avatar:
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
      bio: 'Dev focuses on performance, architecture, and mentoring advanced frontend teams.',
    },
    curriculum: [
      {
        id: 'js-sec-1',
        title: 'Core Thinking',
        lessons: [
          {
            id: 'js-lesson-1',
            title: 'Patterns for Data Transformation',
            duration: '13:27',
            summary: 'Work with map/reduce/filter patterns to solve real tasks.',
            videoUrl: 'https://www.youtube.com/embed/W6NZfCO5SIk',
          },
          {
            id: 'js-lesson-2',
            title: 'Asynchronous Flows and Resilience',
            duration: '14:31',
            summary: 'Handle async logic and retries in a maintainable way.',
            videoUrl: 'https://www.youtube.com/embed/PoRJizFvM7s',
          },
        ],
      },
    ],
  },
  {
    id: 'productivity-for-engineers',
    slug: 'productivity-for-engineers',
    title: 'Productivity Systems for Engineers',
    category: 'Career',
    level: 'Beginner',
    price: 2499,
    duration: '2h 45m',
    thumbnail:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    tags: ['Productivity', 'Planning', 'Focus'],
    rating: 4.3,
    reviewsCount: 56,
    description:
      'Build repeatable focus systems, planning rituals, and healthy execution habits as an engineer.',
    instructor: {
      name: 'Evan Ross',
      title: 'Engineering Manager',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      bio: 'Evan coaches developers on sustainable performance and career growth.',
    },
    curriculum: [
      {
        id: 'pd-sec-1',
        title: 'Execution Frameworks',
        lessons: [
          {
            id: 'pd-lesson-1',
            title: 'Weekly Planning for Makers',
            duration: '08:51',
            summary: 'Use practical planning loops tailored for engineering work.',
            videoUrl: 'https://www.youtube.com/embed/IlU-zDU6aQ0',
          },
          {
            id: 'pd-lesson-2',
            title: 'Focus Blocks and Energy Management',
            duration: '09:30',
            summary: 'Design deep-work routines that survive real team schedules.',
            videoUrl: 'https://www.youtube.com/embed/1-SvuFIQjK8',
          },
        ],
      },
    ],
  },
]

export const categories = ['All', 'Web Development', 'UI Design', 'Design', 'Programming', 'Career']

export const levels = ['All', 'Beginner', 'Intermediate', 'Advanced']

export const priceFilters = ['All', 'Free', 'Paid']
