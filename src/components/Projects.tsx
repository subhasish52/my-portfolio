import { ExternalLink, Github, FileText, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import project images
import llmMemoryImage from '@/assets/projects/llm-memory.jpg';
import f1PredictorImage from '@/assets/projects/f1-predictor.jpg';
import ecoTrackerImage from '@/assets/projects/eco-tracker.jpg';
import marksOcrImage from '@/assets/projects/marks-ocr.jpg';

const Projects = () => {
  const projects = [
    {
      title: "LLM Memory System",
      date: "2024",
      image: llmMemoryImage,
      description: "Advanced memory management system for Large Language Models, implementing efficient context retention and retrieval mechanisms for improved conversational AI performance.",
      longDescription: "This project focuses on developing sophisticated memory architectures for LLMs, enabling them to maintain context across extended conversations while optimizing memory usage and retrieval speed.",
      tags: ["PyTorch", "Transformers", "NLP", "Memory Networks", "Python"],
      repoUrl: "<your_repo_url_here>",
      readmeUrl: "<readme_url_here>",
      featured: true
    },
    {
      title: "F1 Race Results Predictor",
      date: "2024",
      image: f1PredictorImage,
      description: "Machine learning model achieving 94.5% accuracy in predicting Formula 1 race outcomes using historical data, weather conditions, and driver performance metrics.",
      longDescription: "Comprehensive sports analytics system that processes multiple data sources including historical race results, weather patterns, track characteristics, and driver statistics to predict race outcomes with exceptional accuracy.",
      tags: ["scikit-learn", "pandas", "Data Analysis", "Sports Analytics", "Python"],
      repoUrl: "<your_repo_url_here>",
      readmeUrl: "<readme_url_here>",
      featured: true
    },
    {
      title: "Environmental Impact Tracker",
      date: "2024",
      image: ecoTrackerImage,
      description: "Sustainability platform for tracking and analyzing environmental impact metrics, featuring carbon footprint calculation and eco-friendly recommendations.",
      longDescription: "Full-stack environmental monitoring application that helps users track their carbon footprint, analyze environmental impact, and receive personalized recommendations for sustainable living practices.",
      tags: ["Flask", "Data Visualization", "Environmental Tech", "API Development", "Python"],
      repoUrl: "<your_repo_url_here>",
      readmeUrl: "<readme_url_here>",
      featured: false
    },
    {
      title: "Academic Marks OCR System",
      date: "2023",
      image: marksOcrImage,
      description: "Optical Character Recognition system for digitizing handwritten academic marks with high accuracy, streamlining grade processing for educational institutions.",
      longDescription: "Advanced OCR solution specifically designed for academic environments, capable of accurately recognizing and digitizing handwritten marks and grades from various document formats, significantly reducing manual data entry work.",
      tags: ["Computer Vision", "OCR", "TensorFlow", "Image Processing", "Python"],
      repoUrl: "<your_repo_url_here>",
      readmeUrl: "<readme_url_here>",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  const ProjectCard = ({ project, isFeatured = false }: { project: any, isFeatured?: boolean }) => (
    <div className={`project-card ${isFeatured ? 'lg:col-span-2' : ''}`}>
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
        <div className="absolute top-4 right-4">
          <div className="flex items-center gap-2 text-xs bg-card/80 backdrop-blur-sm px-2 py-1 rounded-full">
            <Calendar className="w-3 h-3" />
            {project.date}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <span key={tag} className="tech-badge">
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-3 pt-4 border-t border-border/20">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-primary text-primary hover:bg-primary hover:text-foreground"
            asChild
          >
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" />
              View Repo
            </a>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-accent-warm text-accent-warm hover:bg-accent-warm hover:text-foreground"
            asChild
          >
            <a href={project.readmeUrl} target="_blank" rel="noopener noreferrer">
              <FileText className="w-4 h-4 mr-2" />
              Readme
            </a>
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-accent-deep/5 to-accent-mid/5">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Showcase of my machine learning and deep learning projects, from LLM systems to computer vision applications
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-8 text-center">
              <span className="text-accent-gold">★</span> Highlighted Work
            </h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={index} project={project} isFeatured={true} />
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center">More Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </div>

          {/* Project Placeholder Notice */}
          <div className="mt-12 text-center">
            <div className="inline-block p-6 card-gradient rounded-xl border border-primary/20">
              <h4 className="text-lg font-semibold text-primary mb-2">Repository Links</h4>
              <p className="text-muted-foreground text-sm max-w-md">
                Project repository and README links are placeholder URLs. 
                They can be easily updated to point to actual GitHub repositories and documentation.
              </p>
              <div className="flex justify-center gap-3 mt-4">
                <span className="tech-badge">GitHub Integration Ready</span>
                <span className="tech-badge">Easy URL Updates</span>
              </div>
            </div>
          </div>

          {/* GitHub Profile Link */}
          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-foreground"
              asChild
            >
              <a href="https://github.com/subhasish52" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                View All Projects on GitHub
                <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
