import { Layers } from 'lucide-react';
import './TechStack.css';

const techCategories = [
  {
    title: 'Frontend Technologies',
    items: [
      {
        name: 'React.js',
        description: 'Building interactive user interfaces.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg'
      },
      {
        name: 'Vite',
        description: 'Fast frontend development and build tool.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg'
      },
      {
        name: 'JavaScript',
        description: 'Application functionality.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg'
      },
      {
        name: 'HTML5',
        description: 'Website structure.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg'
      },
      {
        name: 'CSS3',
        description: 'Styling and responsive design.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg'
      },
      {
        name: 'React Router DOM',
        description: 'Navigation between pages.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactrouter/reactrouter-original.svg'
      },
      {
        name: 'Axios',
        description: 'Frontend and backend API communication.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/axios/axios-plain.svg'
      },
      {
        name: 'Lucide React',
        description: 'Modern user interface icons.',
        logo: 'https://lucide.dev/logo.light.svg'
      }
    ]
  },
  {
    title: 'Backend Technologies',
    items: [
      {
        name: 'Node.js',
        description: 'JavaScript runtime environment.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg'
      },
      {
        name: 'Express.js',
        description: 'Backend framework for APIs.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
        invertOnDark: true
      },
      {
        name: 'REST API',
        description: 'Communication between frontend and backend.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/openapi/openapi-original.svg'
      }
    ]
  },
  {
    title: 'Database',
    items: [
      {
        name: 'MongoDB',
        description: 'Stores user profiles, likes, matches and messages.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg'
      },
      {
        name: 'Mongoose',
        description: 'MongoDB object modeling.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongoose/mongoose-original.svg'
      }
    ]
  },
  {
    title: 'Additional Tools',
    items: [
      {
        name: 'Git',
        description: 'Version control.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg'
      },
      {
        name: 'GitHub',
        description: 'Source code management.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
        invertOnDark: true
      },
      {
        name: 'Postman',
        description: 'API testing.',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg'
      }
    ]
  }
];

const TechStack = () => {
  return (
    <div className="tech-page section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Architecture & Tools</span>
          <h1 className="section-title">Powered By Modern Technology</h1>
          <p className="section-subtitle">
            Discover the technologies behind GoldMatch.
          </p>
        </div>

        <div className="tech-categories">
          {techCategories.map((category) => (
            <section key={category.title} className="tech-category">
              <h2 className="tech-category-title">{category.title}</h2>
              <div className="tech-grid">
                {category.items.map((tech) => (
                  <article key={tech.name} className="tech-card">
                    <div className="tech-logo-box">
                      <img
                        src={tech.logo}
                        alt={`${tech.name} logo`}
                        className={`tech-logo ${tech.invertOnDark ? 'invert-logo' : ''}`}
                      />
                    </div>
                    <h3>{tech.name}</h3>
                    <p>{tech.description}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mern-why-card">
          <div className="mern-why-icon">
            <Layers size={28} />
          </div>
          <h2>Why We Chose MERN Stack?</h2>
          <p>
            Using MongoDB, Express.js, React.js, and Node.js together creates a unified JavaScript
            ecosystem from database to browser. React delivers fast, component-driven interfaces,
            Node.js and Express.js power clean and scalable REST APIs, and MongoDB with Mongoose
            stores flexible user profiles, likes, mutual matches, and conversations seamlessly in
            JSON-like documents.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TechStack;
