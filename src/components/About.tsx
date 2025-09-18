const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            About <span className="text-primary">Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* About Text */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate Machine Learning and Deep Learning enthusiast currently pursuing my B.Tech in Computer Science Engineering at Silicon University. With a strong CGPA of 9.1/10, I focus on developing innovative solutions in OCR, Generative AI, Computer Vision, and NLP.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                My journey in AI/ML has been driven by curiosity and a desire to solve real-world problems. From building LLM memory systems to developing accurate sports prediction models, I enjoy exploring the intersection of technology and practical applications.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Education</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>B.Tech CSE, Silicon University</p>
                    <p>CGPA: 9.1/10</p>
                    <p>Expected: 2026</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Specializations</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Machine Learning</p>
                    <p>Deep Learning</p>
                    <p>Computer Vision</p>
                    <p>Natural Language Processing</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="space-y-6">
              <div className="card-gradient p-6 rounded-xl">
                <h4 className="text-xl font-semibold text-primary mb-4">Quick Facts</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Current Year</span>
                    <span className="font-medium">3rd Year B.Tech</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">University</span>
                    <span className="font-medium">Silicon University</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">CGPA</span>
                    <span className="font-medium text-accent-gold">9.1/10</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Location</span>
                    <span className="font-medium">Bhubaneswar, India</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Focus Areas</span>
                    <span className="font-medium">ML/DL, OCR, Gen AI</span>
                  </div>
                </div>
              </div>

              <div className="card-gradient p-6 rounded-xl">
                <h4 className="text-xl font-semibold text-primary mb-4">Current Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Generative AI', 'Computer Vision', 'OCR Systems', 
                    'LLM Applications', 'Sports Analytics', 'Environmental Tech'
                  ].map((interest) => (
                    <span 
                      key={interest}
                      className="tech-badge"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;