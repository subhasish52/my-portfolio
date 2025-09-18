import { Code, Database, Brain, Wrench, Cloud, Monitor } from 'lucide-react';
import { useState } from 'react';

const TechStack = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const techCategories = [
    {
      title: "Languages",
      icon: Code,
      color: "text-accent-gold",
      bgColor: "bg-accent-gold/10",
      technologies: [
        { name: "Python", level: "Advanced", description: "Primary language for ML/DL projects" },
        { name: "C++", level: "Intermediate", description: "Competitive programming and algorithms" },
        { name: "C", level: "Intermediate", description: "System programming fundamentals" },
        { name: "R", level: "Familiar", description: "Statistical analysis and data science" }
      ]
    },
    {
      title: "ML/DL Frameworks",
      icon: Brain,
      color: "text-accent-warm",
      bgColor: "bg-accent-warm/10",
      technologies: [
        { name: "PyTorch", level: "Advanced", description: "Primary deep learning framework" },
        { name: "TensorFlow", level: "Intermediate", description: "Neural networks and model deployment" },
        { name: "Keras", level: "Intermediate", description: "High-level neural networks API" },
        { name: "scikit-learn", level: "Advanced", description: "Classical machine learning algorithms" }
      ]
    },
    {
      title: "Data Science",
      icon: Database,
      color: "text-primary",
      bgColor: "bg-primary/10",
      technologies: [
        { name: "pandas", level: "Advanced", description: "Data manipulation and analysis" },
        { name: "numpy", level: "Advanced", description: "Numerical computing and arrays" },
        { name: "matplotlib", level: "Intermediate", description: "Data visualization and plotting" },
        { name: "seaborn", level: "Intermediate", description: "Statistical data visualization" }
      ]
    },
    {
      title: "NLP & Web",
      icon: Cloud,
      color: "text-accent-mid",
      bgColor: "bg-accent-mid/10",
      technologies: [
        { name: "spaCy", level: "Intermediate", description: "Natural language processing" },
        { name: "BeautifulSoup", level: "Intermediate", description: "Web scraping and parsing" },
        { name: "FastAPI", level: "Familiar", description: "Modern Python web framework" },
        { name: "Flask", level: "Familiar", description: "Lightweight web applications" }
      ]
    },
    {
      title: "Databases & Tools",
      icon: Wrench,
      color: "text-accent-warm",
      bgColor: "bg-accent-warm/10",
      technologies: [
        { name: "CockroachDB", level: "Familiar", description: "Distributed SQL database" },
        { name: "MySQL", level: "Intermediate", description: "Relational database management" },
        { name: "SQLite", level: "Intermediate", description: "Lightweight database solution" },
        { name: "Pinecone", level: "Familiar", description: "Vector database for embeddings" }
      ]
    },
    {
      title: "Development Environment",
      icon: Monitor,
      color: "text-primary",
      bgColor: "bg-primary/10",
      technologies: [
        { name: "VS Code", level: "Advanced", description: "Primary development environment" },
        { name: "Google Colab", level: "Advanced", description: "ML experimentation and prototyping" },
        { name: "Jupyter Notebook", level: "Advanced", description: "Interactive data science" },
        { name: "Postman", level: "Intermediate", description: "API testing and development" }
      ]
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Advanced': return 'text-accent-gold';
      case 'Intermediate': return 'text-accent-warm';
      case 'Familiar': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'Advanced': return 'bg-accent-gold/20 text-accent-gold';
      case 'Intermediate': return 'bg-accent-warm/20 text-accent-warm';
      case 'Familiar': return 'bg-primary/20 text-primary';
      default: return 'bg-muted/20 text-muted-foreground';
    }
  };

  return (
    <section id="tech" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Tech <span className="text-primary">Stack</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Technologies and tools I work with to build intelligent systems and data-driven solutions
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techCategories.map((category, index) => (
              <div
                key={category.title}
                className={`project-card cursor-pointer transition-all duration-300 ${
                  selectedCategory === category.title ? 'scale-105 glow-effect' : ''
                }`}
                onClick={() => setSelectedCategory(
                  selectedCategory === category.title ? null : category.title
                )}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${category.bgColor}`}>
                    <category.icon className={`w-6 h-6 ${category.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                <div className="space-y-3">
                  {category.technologies.map((tech) => (
                    <div
                      key={tech.name}
                      className={`flex items-center justify-between p-3 rounded-lg bg-muted/5 border border-muted/20 transition-all duration-200 hover:bg-muted/10 hover:border-primary/30 ${
                        selectedCategory === category.title ? 'bg-muted/10 border-primary/20' : ''
                      }`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-foreground">{tech.name}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getLevelBadge(tech.level)}`}>
                            {tech.level}
                          </span>
                        </div>
                        {(selectedCategory === category.title || selectedCategory === null) && (
                          <p className="text-xs text-muted-foreground">{tech.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {selectedCategory !== category.title && (
                  <div className="mt-4 text-center">
                    <span className="text-sm text-muted-foreground">
                      Click to see details
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Additional Tools Section */}
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-semibold mb-6">Additional Tools & Validation</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: 'Pydantic', description: 'Data validation and settings management' },
                { name: 'Bruno', description: 'API client and testing' },
                { name: 'Git', description: 'Version control and collaboration' },
                { name: 'Docker', description: 'Containerization and deployment' },
                { name: 'Linux', description: 'Server management and scripting' }
              ].map((tool) => (
                <div
                  key={tool.name}
                  className="tech-badge group relative"
                  title={tool.description}
                >
                  {tool.name}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-card border border-border rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                    {tool.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;