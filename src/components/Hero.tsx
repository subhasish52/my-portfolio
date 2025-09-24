import { Button } from '@/components/ui/button';
import { Download, ArrowDown } from 'lucide-react';
const profileImage = '/subhasish_praharaj_profile_photo.png';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Profile Image */}
          <div className="lg:order-2 order-1">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <img
                src={profileImage}
                alt="Subhasish Praharaj - ML/DL Developer"
                className="w-full h-full object-cover rounded-full border-4 border-primary/20 glow-effect"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-accent-warm/10" />
            </div>
          </div>

          {/* Hero Content */}
          <div className="lg:order-1 order-2 text-center lg:text-left lg:flex-1">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight">
                  <span className="bg-gradient-to-r from-primary to-accent-warm bg-clip-text text-transparent">
                    Subhasish
                  </span>
                  <br />
                  <span className="text-foreground">Praharaj</span>
                </h1>
                
                <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mt-4 leading-relaxed">
                  Machine Learning & Deep Learning Enthusiast
                </p>
                
                <p className="text-base md:text-lg text-accent-gold mt-2">
                  OCR · Generative AI · Computer Vision · NLP
                </p>
                
                <p className="text-sm md:text-base text-muted-foreground mt-3">
                  3rd-year B.Tech CSE | Silicon University — CGPA: 9.1/10
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="cta-gradient text-foreground hover:scale-105 transition-transform glow-effect"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Resume
                </Button>
                
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={scrollToContact}
                  className="border-primary text-primary hover:bg-primary hover:text-foreground transition-all"
                >
                  Let's Connect
                  <ArrowDown className="w-5 h-5 ml-2" />
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-border/20">
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-primary">2+</div>
                  <div className="text-sm text-muted-foreground">Years ML Experience</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-accent-gold">94.5%</div>
                  <div className="text-sm text-muted-foreground">F1 Predictor Accuracy</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl font-bold text-accent-warm">10+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;