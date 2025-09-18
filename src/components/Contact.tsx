import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Send, Mail, Github, Linkedin, Instagram, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    if (!validateEmail(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate form submission - in real implementation, this would integrate with:
      // - Netlify Forms
      // - EmailJS
      // - Formspree
      // - Custom backend API
      
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
      
      // For now, we'll just show success and could integrate with mailto or form service
      const mailtoLink = `mailto:subhasishpraharaj52@gmail.com?subject=${encodeURIComponent(formData.subject || `Message from ${formData.name}`)}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      
      window.location.href = mailtoLink;

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      });

      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' });
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      platform: 'GitHub',
      username: '@subhasish52',
      url: 'https://github.com/subhasish52',
      icon: Github,
      color: 'text-foreground hover:text-primary'
    },
    {
      platform: 'LinkedIn',
      username: 'subhasish-praharaj',
      url: 'https://www.linkedin.com/in/subhasish-praharaj-075669286',
      icon: Linkedin,
      color: 'text-blue-400 hover:text-blue-300'
    },
    {
      platform: 'Instagram',
      username: '@kha__mosh',
      url: 'https://instagram.com/kha__mosh',
      icon: Instagram,
      color: 'text-pink-400 hover:text-pink-300'
    },
    {
      platform: 'Discord',
      username: '@subhasish52',
      url: '#',
      icon: MessageSquare,
      color: 'text-indigo-400 hover:text-indigo-300'
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let's <span className="text-primary">Connect</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Interested in collaborating on ML/DL projects, discussing research opportunities, or just want to say hello? I'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="project-card">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-foreground">Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-foreground">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="subject" className="text-foreground">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="What's this about?"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-foreground">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your message here..."
                    required
                    rows={6}
                    className="mt-2 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cta-gradient text-foreground hover:scale-105 transition-transform disabled:hover:scale-100"
                >
                  {isSubmitting ? (
                    <>Sending...</>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>

              {/* Form Integration Notice */}
              <div className="mt-6 p-4 bg-muted/5 rounded-lg border border-muted/20">
                <p className="text-xs text-muted-foreground text-center">
                  This form integrates with email services for seamless contact management. 
                  Currently configured to open your default email client.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Direct Contact */}
              <div className="project-card">
                <h3 className="text-xl font-semibold text-foreground mb-4">Get In Touch</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:subhasishpraharaj52@gmail.com"
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/5 hover:bg-muted/10 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <div className="font-medium text-foreground">Email</div>
                      <div className="text-sm text-muted-foreground">subhasishpraharaj52@gmail.com</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="project-card">
                <h3 className="text-xl font-semibold text-foreground mb-4">Connect on Social</h3>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target={social.platform !== 'Discord' ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/5 hover:bg-muted/10 transition-colors group"
                    >
                      <social.icon className={`w-5 h-5 ${social.color} transition-colors`} />
                      <div>
                        <div className="font-medium text-foreground text-sm">{social.platform}</div>
                        <div className="text-xs text-muted-foreground">{social.username}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="project-card">
                <h3 className="text-xl font-semibold text-foreground mb-4">Availability</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Response Time:</span>
                    <span className="text-foreground">Within 24 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Best Contact:</span>
                    <span className="text-foreground">Email</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time Zone:</span>
                    <span className="text-foreground">IST (UTC+5:30)</span>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                  <p className="text-sm text-primary text-center">
                    🚀 Open to internship opportunities, research collaborations, and interesting ML/DL projects!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;