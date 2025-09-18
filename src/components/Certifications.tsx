import { Award, Calendar, ExternalLink, Star, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Certifications = () => {
  const certifications = [
    {
      title: "Machine Learning Specialization",
      issuer: "Coursera - Stanford University",
      date: "2024",
      credentialId: "ML-SPEC-2024-001",
      image: "/api/placeholder/300/200", // Placeholder for now
      description: "Comprehensive specialization covering supervised learning, unsupervised learning, and reinforcement learning",
      skills: ["Supervised Learning", "Neural Networks", "Unsupervised Learning"],
      credentialUrl: "<credential_url_here>",
      featured: true
    },
    {
      title: "Deep Learning Specialization",
      issuer: "Coursera - deeplearning.ai",
      date: "2024",
      credentialId: "DL-SPEC-2024-002",
      image: "/api/placeholder/300/200",
      description: "Advanced deep learning concepts including CNNs, RNNs, and Transformers",
      skills: ["Deep Neural Networks", "CNN", "RNN", "Transformers"],
      credentialUrl: "<credential_url_here>",
      featured: true
    },
    {
      title: "Computer Vision Fundamentals",
      issuer: "Udacity",
      date: "2023",
      credentialId: "CV-FUND-2023-003",
      image: "/api/placeholder/300/200",
      description: "Comprehensive course on computer vision techniques and applications",
      skills: ["Image Processing", "Object Detection", "Feature Extraction"],
      credentialUrl: "<credential_url_here>",
      featured: false
    },
    {
      title: "Natural Language Processing",
      issuer: "edX - MIT",
      date: "2023",
      credentialId: "NLP-MIT-2023-004",
      image: "/api/placeholder/300/200",
      description: "Advanced NLP techniques including sentiment analysis and language modeling",
      skills: ["NLP", "Sentiment Analysis", "Language Models"],
      credentialUrl: "<credential_url_here>",
      featured: false
    },
    {
      title: "Python for Data Science",
      issuer: "DataCamp",
      date: "2022",
      credentialId: "PY-DS-2022-005",
      image: "/api/placeholder/300/200",
      description: "Comprehensive Python programming for data science applications",
      skills: ["Python", "Pandas", "NumPy", "Data Analysis"],
      credentialUrl: "<credential_url_here>",
      featured: false
    },
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2024",
      credentialId: "AWS-CP-2024-006",
      image: "/api/placeholder/300/200",
      description: "Foundational understanding of AWS cloud services and architecture",
      skills: ["Cloud Computing", "AWS Services", "Cloud Architecture"],
      credentialUrl: "<credential_url_here>",
      featured: false
    }
  ];

  const featuredCerts = certifications.filter(cert => cert.featured);
  const otherCerts = certifications.filter(cert => !cert.featured);

  const CertificationCard = ({ cert, isFeatured = false }: { cert: any, isFeatured?: boolean }) => (
    <div className={`project-card ${isFeatured ? 'md:col-span-2 lg:col-span-1' : ''}`}>
      <div className="relative mb-4">
        <div className="w-full h-32 bg-gradient-to-br from-primary/10 to-accent-warm/10 rounded-lg flex items-center justify-center">
          <Award className="w-12 h-12 text-primary" />
        </div>
        {isFeatured && (
          <div className="absolute top-2 left-2">
            <div className="flex items-center gap-1 bg-accent-gold/20 text-accent-gold px-2 py-1 rounded-full text-xs font-medium">
              <Star className="w-3 h-3" />
              Featured
            </div>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <div className="flex items-center gap-1 bg-card/80 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-xs">
            <Calendar className="w-3 h-3" />
            {cert.date}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground mb-1">{cert.title}</h3>
          <p className="text-primary font-medium text-sm">{cert.issuer}</p>
          <p className="text-xs text-muted-foreground">ID: {cert.credentialId}</p>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {cert.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {cert.skills.map((skill: string) => (
            <span key={skill} className="tech-badge text-xs">
              <Zap className="w-3 h-3 mr-1" />
              {skill}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-border/20">
          <Button
            variant="outline"
            size="sm"
            className="w-full border-primary text-primary hover:bg-primary hover:text-foreground"
            asChild
          >
            <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Verify Credential
            </a>
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Certifications & <span className="text-primary">Credentials</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional certifications and courses that validate my expertise in machine learning, 
              deep learning, and related technologies
            </p>
          </div>

          {/* Featured Certifications */}
          <div className="mb-16">
            <h3 className="text-2xl font-heading font-semibold mb-8 text-center">
              <span className="text-accent-gold">★</span> Featured Certifications
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredCerts.map((cert, index) => (
                <CertificationCard key={index} cert={cert} isFeatured={true} />
              ))}
            </div>
          </div>

          {/* Other Certifications */}
          <div>
            <h3 className="text-2xl font-heading font-semibold mb-8 text-center">Additional Certifications</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCerts.map((cert, index) => (
                <CertificationCard key={index} cert={cert} />
              ))}
            </div>
          </div>

          {/* Credential Verification Notice */}
          <div className="mt-12 text-center">
            <div className="inline-block p-6 card-gradient rounded-xl border border-primary/20">
              <h4 className="text-lg font-heading font-semibold text-primary mb-2">Credential Verification</h4>
              <p className="text-muted-foreground text-sm max-w-md">
                All certifications listed above are verifiable through their respective issuing platforms. 
                Click "Verify Credential" to access the original certificates.
              </p>
              <div className="flex justify-center gap-3 mt-4">
                <span className="tech-badge">Verified Credentials</span>
                <span className="tech-badge">Industry Recognized</span>
                <span className="tech-badge">Continuous Learning</span>
              </div>
            </div>
          </div>

          {/* Learning Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{certifications.length}</div>
              <div className="text-sm text-muted-foreground">Total Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-gold">{featuredCerts.length}</div>
              <div className="text-sm text-muted-foreground">Featured Specializations</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-warm">4</div>
              <div className="text-sm text-muted-foreground">Learning Platforms</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">2024</div>
              <div className="text-sm text-muted-foreground">Latest Certification</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
