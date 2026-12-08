// Add, remove or reorder projects here.
// To show a real screenshot instead of the built-in preview, put an image in /public/screenshots
// and set image: '/screenshots/wecare.png' (16:10 works best).
// Leave github / live as null when there is no public link; the button is simply hidden.
export const projects = [
  {
    id: 'tracelens',
    title: 'TraceLens',
    subtitle: 'AI-powered API monitoring and incident management platform',
    status: 'In progress',
    summary:
      'My most ambitious project so far and the place where my frontend work grows into a full-stack system. It is still being built, so details and links will be added as it ships.',
    highlights: [],
    tags: ['Full stack', 'In progress'],
    github: null,
    live: null,
    image: null,
  },
  {
    id: 'wecare',
    title: 'WeCare',
    subtitle: 'Healthcare appointment platform',
    summary:
      'A React application for finding doctors and managing appointments, with sign-in and routing between each step of the flow.',
    highlights: [
      'Doctor discovery and doctor details pages',
      'Authentication',
      'Appointment management',
      'Client-side routing with React Router',
    ],
    tags: ['React.js', 'JavaScript', 'CSS', 'React Router'],
    github: 'https://github.com/devahi2006/wecare-healthcare',
    live: 'https://wecare-healthcare.vercel.app/',
    image: '/Screenshots/wecare.png',
  },
  {
    id: 'drowsiness',
    title: 'Driver Drowsiness Detection',
    subtitle: 'Computer vision project',
    summary:
      'Monitors a driver’s eyes and face through a camera to detect fatigue and raise real-time alerts.',
    highlights: ['Eye and facial monitoring', 'Real-time alerts when fatigue is detected'],
    tags: ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'Pygame'],
    github: 'https://github.com/devahi2006/driver-drowsiness-detection',
    live: null,
    image: null,
  },
  {
    id: 'employee',
    title: 'Employee Management System',
    subtitle: 'Java console application',
    summary:
      'A console-based CRUD application that keeps database access in a DAO layer, separate from the rest of the application logic.',
    highlights: ['Create, read, update and delete employee records', 'DAO architecture over JDBC'],
    tags: ['Java', 'JDBC', 'MySQL'],
    github: 'https://github.com/devahi2006/java-jdbc-employee-management-system',
    live: null,
    image: null,
  },
  {
    id: 'instagram',
    title: 'Instagram UI Clone',
    subtitle: 'Responsive interface study',
    summary: 'A responsive social media interface rebuilt to practise layout, spacing and component structure.',
    highlights: ['Responsive across screen sizes'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/devahi2006/instagram-clone',
    live: null,
    image: null,
  },
]
