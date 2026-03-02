import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'realchief822@gmail.com',
      href: 'mailto:realchief822@gmail.com',
      color: 'primary',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/chief822',
      href: 'https://github.com/chief822',
      color: 'secondary',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/muhammad-ali-khalid822',
      href: 'https://linkedin.com/in/muhammad-ali-khalid822',
      color: 'accent',
    },
  ];

  return (
    <section id="contact" className="py-20 lg:py-32 bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
              <span className="text-primary"># </span>
              Get In Touch
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Interested in collaborating on a project or need help with audio DSP or machine learning? 
              Let's connect and discuss how we can work together.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {contactLinks.map((contact) => {
              const Icon = contact.icon;
              return (
                <Card
                  key={contact.label}
                  className="p-6 bg-card border-border card-hover group text-center"
                >
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className={`inline-flex p-4 bg-${contact.color}/10 rounded-lg mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 text-${contact.color}`} />
                    </div>
                    <h3 className="text-lg font-bold mb-2 font-mono group-hover:text-primary transition-colors">
                      {contact.label}
                    </h3>
                    <p className="text-sm text-muted-foreground break-all">
                      {contact.value}
                    </p>
                  </a>
                </Card>
              );
            })}
          </div>

          {/* CTA Card */}
          <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-border text-center">
            <div className="max-w-2xl mx-auto space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold font-mono">
                Available for Freelance Projects
              </h3>
              <p className="text-muted-foreground text-lg">
                I'm currently open to freelance opportunities in web development, 
                audio DSP consulting, and machine learning implementation.
              </p>
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-background font-mono glow-effect group"
                asChild
              >
                <a href="mailto:your.email@example.com">
                  <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </a>
              </Button>
            </div>
          </Card>

          {/* Update Info Note */}
          <div className="mt-8 p-4 bg-muted/30 border border-border rounded-lg">
            <p className="text-sm text-muted-foreground text-center font-mono">
              <span className="text-primary">// </span>
              Update your contact information in{' '}
              <code className="text-primary">src/components/layout/Contact.tsx</code>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;