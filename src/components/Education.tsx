import { GraduationCap, Award, Briefcase, Calendar } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      institution: "Silicon University",
      degree: "B.Tech Computer Science Engineering",
      duration: "2022 - 2026",
      grade: "CGPA: 9.1/10",
      location: "Bhubaneswar, Odisha",
      highlights: [
        "Specialization in Machine Learning and Deep Learning",
        "Active member of AI/ML research groups",
        "Consistent academic excellence with high CGPA"
      ]
    },
    {
      institution: "Kendriya Vidyalaya",
      degree: "Higher Secondary Education (12th)",
      duration: "2020 - 2022",
      grade: "Percentage: 85.2%",
      location: "Science Stream",
      highlights: [
        "Physics, Chemistry, Mathematics, Computer Science",
        "Strong foundation in analytical thinking",
        "Developed early interest in programming"
      ]
    },
    {
      institution: "Kendriya Vidyalaya",
      degree: "Secondary Education (10th)",
      duration: "2018 - 2020",
      grade: "Percentage: 87.6%",
      location: "CBSE Board",
      highlights: [
        "Excellent performance in Mathematics and Science",
        "Participated in various coding competitions",
        "Leadership roles in school activities"
      ]
    }
  ];

  const internshipTemplate = [
    {
      company: "Available for Internships",
      role: "Machine Learning / Data Science Intern",
      duration: "Seeking Summer 2025",
      type: "template",
      highlights: [
        "Eager to apply ML/DL skills in real-world projects",
        "Interested in computer vision and NLP applications",
        "Available for both remote and on-site opportunities"
      ]
    }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-accent-deep/5 to-accent-mid/5">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Education & <span className="text-primary">Experience</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education Section */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-semibold">Education</h3>
              </div>

              <div className="space-y-6">
                {educationData.map((edu, index) => (
                  <div key={index} className="project-card">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-foreground">{edu.degree}</h4>
                        <p className="text-primary font-medium">{edu.institution}</p>
                        <p className="text-sm text-muted-foreground">{edu.location}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                          <Calendar className="w-4 h-4" />
                          {edu.duration}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-accent-gold">
                          <Award className="w-4 h-4" />
                          {edu.grade}
                        </div>
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Internships Section */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-semibold">Internships & Experience</h3>
              </div>

              <div className="space-y-6">
                {internshipTemplate.map((internship, index) => (
                  <div key={index} className={`project-card ${internship.type === 'template' ? 'border-dashed border-2 border-primary/30' : ''}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold text-foreground">{internship.role}</h4>
                        <p className="text-primary font-medium">{internship.company}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {internship.duration}
                        </div>
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {internship.highlights.map((highlight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    
                    {internship.type === 'template' && (
                      <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                        <p className="text-sm text-primary text-center">
                          This section will be updated with internship experiences. 
                          Open to new opportunities!
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Contact for Opportunities */}
              <div className="mt-8 p-6 card-gradient rounded-xl text-center">
                <h4 className="text-lg font-semibold text-primary mb-2">Open for Opportunities</h4>
                <p className="text-muted-foreground text-sm mb-4">
                  Actively seeking internships and collaboration opportunities in ML/DL, Computer Vision, and NLP.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <span className="tech-badge">Machine Learning</span>
                  <span className="tech-badge">Deep Learning</span>
                  <span className="tech-badge">Computer Vision</span>
                  <span className="tech-badge">NLP</span>
                  <span className="tech-badge">Data Science</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;