import { ExternalLink, Github } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Example project structure - you can easily add your projects here
interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

const Projects = () => {
  // Add your projects to this array
  const projects: Project[] = [
    {
      id: 1,
      title: 'Real-time Voice changer',
      description: 'Voice changer mplemented in C using the WORLD vocoder for maximum performance. Check out the github repo to learn more about it.',
      tags: ['C', 'DSP', 'Audio'],
      github: 'https://github.com/chief822/voice-changer',
      featured: false,
    },
    {
      id: 2,
      title: 'Voice changer',
      description: 'A browser version of the former voice changer written in C, compiled to WebAssembly. ' +
      'The application runs fully client-side in the browser, ensuring no private data is transmitted. Font end made in React + TypeScript',
      tags: ['React', 'TypeScript', 'WebAssembly', 'Audio'],
      github: 'https://github.com/chief822/voice-changer',
      demo: 'https://chief822.github.io/voice_smith_static/',
      featured: true,
    },
    {
      id: 3,
      title: 'Checkers',
      description: 'Multiplayer Checkers game (American variant) that works without any backend. Available online on browser and android (get apk from github releases)' +
      'The game establishes a peer-to-peer connection between players using WebRTC, allowing them to play together with virtually no latency. ' +
      'There is no TURN server configured as a fallback relay, so connections may fail on mobile data or restricted office networks. It should work reliably on typical home Wi-Fi networks. ',
      tags: ['React', 'TypeScript', 'WebRTC', 'P2P', 'Checkers'],
      github: 'https://github.com/chief822/checkers',
      demo: 'https://chief822.github.io/checkers/',
      featured: true,
    },
  ];

  return (
    <section id="projects" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
              <span className="text-primary"># </span>
              Projects
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary via-secondary to-accent mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl">
              A collection of my work in audio signal processing, deep learning, and web development.
            </p>
          </div>

          {/* Projects Grid */}
          {projects.length === 0 ? (
            // Empty State
            <Card className="p-12 bg-card border-2 border-dashed border-border text-center">
              <div className="max-w-md mx-auto space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Github className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-mono">Projects Coming Soon</h3>
                <p className="text-muted-foreground">
                  I'm currently organizing my portfolio. Check back soon to see my work in audio DSP and machine learning.
                </p>
                <div className="pt-4">
                  <p className="text-sm text-muted-foreground font-mono mb-2">
                    To add your projects, edit:
                  </p>
                  <code className="block bg-background border border-border rounded px-4 py-2 text-sm text-primary">
                    src/components/layout/Projects.tsx
                  </code>
                </div>
              </div>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <Card
                  key={project.id}
                  className={`p-6 bg-card border-border card-hover group ${
                    project.featured ? 'md:col-span-2 border-primary/50' : ''
                  }`}
                >
                  {/* Featured Badge */}
                  {project.featured && (
                    <Badge className="mb-4 bg-primary text-background font-mono">
                      Featured
                    </Badge>
                  )}

                  {/* Project Header */}
                  <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="font-mono text-xs bg-background border border-border"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-4 border-t border-border">
                    {project.github && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="font-mono border-primary text-primary hover:bg-primary hover:text-background"
                        asChild
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="font-mono border-secondary text-secondary hover:bg-secondary hover:text-background"
                        asChild
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
          {/*

          {/* How to Add Projects */}
          {/* {projects.length > 0 && (
            <div className="mt-12 p-6 bg-card border border-border rounded-lg">
              <h3 className="text-lg font-bold mb-3 font-mono">
                <span className="text-primary">// </span>
                Adding More Projects
              </h3>
              <p className="text-muted-foreground mb-3">
                To add more projects, simply add them to the projects array in:
              </p>
              <code className="block bg-background border border-border rounded px-4 py-2 text-sm text-primary font-mono">
                src/components/layout/Projects.tsx
              </code>
            </div>
          )}

          */}          
        </div>
      </div>
    </section>
  );
};

export default Projects;