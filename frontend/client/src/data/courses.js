export const MOCK_COURSES = [
  { 
    id: 1, title: "React Masterclass", desc: "Advanced concepts & hooks", category: "Web Dev", duration: "12h",
    videoUrl: "https://www.youtube.com/embed/w7ejDZ8SWv8",
    documentUrl: "https://reactjs.org/docs/getting-started.html",
    quiz: [
      {
        question: "What is React?",
        options: ["A JavaScript framework", "A JavaScript library for building user interfaces", "A server-side language", "A database management system"],
        correctAnswer: "A JavaScript library for building user interfaces"
      },
      {
        question: "What is JSX?",
        options: ["A syntax extension for JavaScript", "A new programming language", "A database query language", "A CSS framework"],
        correctAnswer: "A syntax extension for JavaScript"
      },
      {
        question: "Which hook is used for adding state to functional components?",
        options: ["useEffect", "useContext", "useState", "useReducer"],
        correctAnswer: "useState"
      },
      {
        question: "What is a component in React?",
        options: ["A database table", "An independent, reusable piece of UI", "A CSS file", "A backend server"],
        correctAnswer: "An independent, reusable piece of UI"
      }
    ],
    lessons: [
      { 
        id: 1, title: "Introduction to React", 
        content: "React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called 'components'.\n\nIn this lesson, you will learn the core mental model of React.",
        topics: [
            { id: 101, title: "What is React?" },
            { id: 102, title: "Declarative vs Imperative UI" },
            { id: 103, title: "Setting up your first environment" }
        ]
      },
      { 
        id: 2, title: "Understanding JSX", 
        content: "JSX is a syntax extension for JavaScript. It is recommended to use it with React to describe what the UI should look like. JSX may remind you of a template language, but it comes with the full power of JavaScript.",
        topics: [
            { id: 201, title: "JSX Syntax Basics" },
            { id: 202, title: "Embedding Expressions" },
            { id: 203, title: "JSX Attributes and Styling" }
        ]
      },
      { 
        id: 3, title: "State and useState Hook", 
        content: "Components often need to change what's on the screen as a result of an interaction. Typing into the form should update the input field, clicking 'next' on an image carousel should change which image is displayed. In React, this kind of component-specific memory is called state.",
        topics: [
            { id: 301, title: "Importing useState" },
            { id: 302, title: "Reading State" },
            { id: 303, title: "Updating State properly" }
        ]
      }
    ]
  },
  { 
    id: 2, title: "Node.js Backend", desc: "Build scalable APIs", category: "Backend", duration: "10h",
    videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4",
    documentUrl: "https://nodejs.org/en/docs/",
    quiz: [
      {
        question: "Which of the following is true about Node.js?",
        options: ["It is single-threaded", "It is multi-threaded", "It is fully synchronous", "It lacks file system access"],
        correctAnswer: "It is single-threaded"
      },
      {
        question: "Which built-in module gives access to file reading and writing?",
        options: ["http", "path", "fs", "io"],
        correctAnswer: "fs"
      },
      {
        question: "What is Express.js?",
        options: ["A database", "A frontend library", "A fast web framework for Node.js", "A programming language"],
        correctAnswer: "A fast web framework for Node.js"
      },
      {
        question: "How do you start a Node REPL?",
        options: ["Typing 'node' in terminal", "Typing 'repl' in terminal", "Typing 'start-node' in terminal", "Using 'npm init'"],
        correctAnswer: "Typing 'node' in terminal"
      }
    ],
    lessons: [
      { id: 1, title: "What is Node.js?", content: "Node.js is an open-source runtime.", topics: [{id: 401, title: "Event Loop"}, {id: 402, title: "V8 Engine"}] },
      { id: 2, title: "HTTP Server", content: "Using the built-in 'http' module.", topics: [{id: 501, title: "Creating server"}, {id: 502, title: "Req and Res objects"}] },
      { id: 3, title: "Express.js", content: "Fast web framework.", topics: [{id: 601, title: "Routing"}, {id: 602, title: "Middleware"}] }
    ]
  },
  { 
    id: 3, title: "MongoDB Essentials", desc: "NoSQL DB design", category: "Database", duration: "5h",
    videoUrl: "https://www.youtube.com/embed/pWbMrx5rVBE",
    documentUrl: "https://www.mongodb.com/docs/",
    quiz: [
      {
        question: "What storage format does MongoDB use?",
        options: ["XML files", "Relational tables", "BSON documents", "CSV text"],
        correctAnswer: "BSON documents"
      },
      {
        question: "What is a Collection in MongoDB equivalent to in SQL?",
        options: ["A row", "A database", "A table", "A primary key"],
        correctAnswer: "A table"
      },
      {
        question: "Which ODM is commonly used with MongoDB in Node.js?",
        options: ["Sequelize", "Mongoose", "Prisma", "TypeORM"],
        correctAnswer: "Mongoose"
      },
      {
        question: "MongoDB is considered what type of database?",
        options: ["Relational", "NoSQL", "Graph", "Time Series"],
        correctAnswer: "NoSQL"
      }
    ],
    lessons: [
      { id: 1, title: "Intro to NoSQL", content: "NoSQL mechanisms.", topics: [{id: 701, title: "Documents"}, {id: 702, title: "Collections"}] },
      { id: 2, title: "Mongoose ODM", content: "Schema-based modeling.", topics: [{id: 801, title: "Schemas"}, {id: 802, title: "Models"}] }
    ]
  },
  { 
    id: 4, title: "UI/UX Design UI", desc: "Figma & Design Systems", category: "Design", duration: "8h", 
    videoUrl: "https://www.youtube.com/embed/c9Wg6Cb_YlU",
    documentUrl: "https://help.figma.com/",
    quiz: [
      {
        question: "Figma is best described as a tool for:",
        options: ["Database modeling", "Writing backend APIs", "Collaborative UI/UX design", "Audio editing"],
        correctAnswer: "Collaborative UI/UX design"
      },
      {
        question: "What is a Design System?",
        options: ["A collection of reusable components", "A server configuration", "An algorithm", "A payment gateway"],
        correctAnswer: "A collection of reusable components"
      },
      {
        question: "In UI/UX, what does UX stand for?",
        options: ["User Exchange", "Universal Experience", "User Experience", "United XML"],
        correctAnswer: "User Experience"
      },
      {
        question: "Which feature in Figma allows prototyping?",
        options: ["Design Tab", "Prototype Tab", "Inspect Tab", "Export Tab"],
        correctAnswer: "Prototype Tab"
      }
    ],
    lessons: [{ id: 1, title: "Figma Interface", content: "Figma is powerful.", topics: [{id: 901, title: "Tools"}] }] 
  },
  { 
    id: 5, title: "Python for Data Science", desc: "Pandas, NumPy, Matplotlib", category: "Data", duration: "15h", 
    videoUrl: "https://www.youtube.com/embed/LHBE6Q9XlzI",
    documentUrl: "https://pandas.pydata.org/docs/",
    quiz: [
      {
        question: "Which Python library is widely used for data manipulation?",
        options: ["Flask", "Pandas", "Django", "PyGame"],
        correctAnswer: "Pandas"
      },
      {
        question: "How do you print something in Python 3?",
        options: ["console.log()", "print()", "System.out.println()", "echo"],
        correctAnswer: "print()"
      },
      {
        question: "What is NumPy mainly used for?",
        options: ["Web Design", "Styling text", "Numerical computing", "Database hosting"],
        correctAnswer: "Numerical computing"
      },
      {
        question: "What is Matplotlib used for?",
        options: ["Game dev", "Data visualization", "Network requests", "Machine learning models"],
        correctAnswer: "Data visualization"
      }
    ],
    lessons: [{id: 1, title: "Python Basics", content: "print('Hello')", topics: [{id: 902, title: "Syntax"}] }] 
  },
  { 
    id: 6, title: "Machine Learning A-Z", desc: "Algorithms & Models", category: "Data", duration: "20h", 
    videoUrl: "https://www.youtube.com/embed/Gv9_4yMHFhI",
    documentUrl: "https://scikit-learn.org/stable/user_guide.html",
    quiz: [
      {
        question: "What is supervised learning?",
        options: ["Learning without labels", "Learning with labeled training data", "A framework in JS", "A hardware component"],
        correctAnswer: "Learning with labeled training data"
      },
      {
        question: "Which algorithm is used for classifying discrete categories?",
        options: ["Linear Regression", "Logistic Regression", "K-Means", "PCA"],
        correctAnswer: "Logistic Regression"
      },
      {
        question: "What is the purpose of training data?",
        options: ["To evaluate final model", "To teach the model hidden patterns", "To style the frontend", "To clear memory"],
        correctAnswer: "To teach the model hidden patterns"
      },
      {
        question: "What does 'Overfitting' mean in ML?",
        options: ["Model is too simple", "Model memorized training data", "Server has too much RAM", "Dataset is over-sized"],
        correctAnswer: "Model memorized training data"
      }
    ],
    lessons: [{id: 1, title: "ML Basics", content: "ML is cool.", topics: [{id: 903, title: "Supervised Learning"}] }] 
  },
  { 
    id: 7, title: "Cybersecurity Basics", desc: "Protect web applications", category: "Security", duration: "6h", 
    videoUrl: "https://www.youtube.com/embed/inWWhru4lcI",
    documentUrl: "https://owasp.org/www-project-top-ten/",
    quiz: [
      {
        question: "What does XSS stand for?",
        options: ["XML Server Site", "Cross Site Scripting", "XML Security System", "X-ray Server System"],
        correctAnswer: "Cross Site Scripting"
      },
      {
        question: "What does CSRF mean?",
        options: ["Cross-Site Request Forgery", "Central System Random Files", "Customer Service Response Format", "Cyber Security Rescue Force"],
        correctAnswer: "Cross-Site Request Forgery"
      },
      {
        question: "Which is a good method for password security?",
        options: ["Store as plain text", "Hashing with a salt", "Base64 encoding", "Symmetric encryption"],
        correctAnswer: "Hashing with a salt"
      },
      {
        question: "What is SQL Injection?",
        options: ["A database optimization", "A malicious script inserted into a query", "A backup protocol", "A CSS exploit"],
        correctAnswer: "A malicious script inserted into a query"
      }
    ],
    lessons: [{id: 1, title: "Security 101", content: "Don't get hacked.", topics: [{id: 904, title: "XSS & CSRF"}] }] 
  },
  { 
    id: 8, title: "DevOps with Docker", desc: "Containerize your apps", category: "DevOps", duration: "7h", 
    videoUrl: "https://www.youtube.com/embed/gAkwW2tuIqE",
    documentUrl: "https://docs.docker.com/",
    quiz: [
      {
        question: "What is a primary benefit of using Docker?",
        options: ["It writes the code for you", "It makes applications bug-free", "It provides isolated environments called containers", "It only runs on Linux"],
        correctAnswer: "It provides isolated environments called containers"
      },
      {
        question: "What file is used to define a Docker image?",
        options: ["package.json", "Dockerfile", "docker.yaml", "config.xml"],
        correctAnswer: "Dockerfile"
      },
      {
        question: "Which command runs a container?",
        options: ["docker run", "docker boot", "docker build", "docker execute"],
        correctAnswer: "docker run"
      },
      {
        question: "What is Docker Hub?",
        options: ["A networking switch", "A local GUI for Docker", "A cloud registry for Docker images", "A terminal tool"],
        correctAnswer: "A cloud registry for Docker images"
      }
    ],
    lessons: [{id: 1, title: "Docker 101", content: "Containers are lightweight.", topics: [{id: 905, title: "Docker syntax"}] }] 
  },
  { 
    id: 9, title: "Mastering AWS", desc: "Cloud computing infrastructure", category: "Cloud", duration: "18h", 
    videoUrl: "https://www.youtube.com/embed/3hLmDS179YE",
    documentUrl: "https://aws.amazon.com/documentation/",
    quiz: [
      {
        question: "What AWS service provides resizable compute capacity via virtual servers?",
        options: ["Amazon S3", "Amazon EC2", "AWS Lambda", "Amazon RDS"],
        correctAnswer: "Amazon EC2"
      },
      {
        question: "Which AWS service is commonly used for storing files?",
        options: ["Amazon RDS", "Amazon S3", "AWS IAM", "Amazon Route 53"],
        correctAnswer: "Amazon S3"
      },
      {
        question: "What does IAM stand for?",
        options: ["Identity and Access Management", "Internet Assigned Machines", "Intelligent AWS Manager", "Internal Asset Monitoring"],
        correctAnswer: "Identity and Access Management"
      },
      {
        question: "What is AWS Lambda?",
        options: ["A serverless compute service", "A database engine", "A domain registry", "A load balancer"],
        correctAnswer: "A serverless compute service"
      }
    ],
    lessons: [{id: 1, title: "AWS EC2", content: "Elastic compute cloud.", topics: [{id: 906, title: "Instances"}] }] 
  },
  { 
    id: 10, title: "Fullstack Next.js", desc: "SSR, SSG, API Routes", category: "Web Dev", duration: "14h", 
    videoUrl: "https://www.youtube.com/embed/Sklc_fQBmcs",
    documentUrl: "https://nextjs.org/docs",
    quiz: [
      {
        question: "What does SSR stand for in Next.js?",
        options: ["Server-Site Rendering", "Server-Side Rendering", "Simple Server React", "Synchronous Server Requests"],
        correctAnswer: "Server-Side Rendering"
      },
      {
        question: "What does SSG stand for?",
        options: ["Static Site Generation", "Server Side Gen", "Simple Site Grid", "Synchronous Site Growth"],
        correctAnswer: "Static Site Generation"
      },
      {
        question: "Which folder is used for App Router in modern Next.js?",
        options: ["pages", "components", "app", "api"],
        correctAnswer: "app"
      },
      {
        question: "Is Next.js built on top of React?",
        options: ["Yes", "No", "Only for mobile apps", "Only for databases"],
        correctAnswer: "Yes"
      }
    ],
    lessons: [{id: 1, title: "Next.js routing", content: "App Router.", topics: [{id: 907, title: "Page routing"}] }] 
  }
];
