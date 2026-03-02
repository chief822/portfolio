import { Code2, Sparkles, Waves } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
              <span className="text-primary"># </span>
              About
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary via-secondary to-accent" />
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column - Bio */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a self-taught developer with a passion for solving complex technical problems at the intersection of <span className="text-primary font-semibold">audio signal processing</span> and <span className="text-secondary font-semibold">machine learning</span>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My journey into programming started with curiosity about how audio software manipulates sound, which led me down the rabbit hole of DSP algorithms and eventually into the world of deep learning.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe in learning by building. Every project is an opportunity to dive deeper into the mathematics and implementation details that make these technologies work.
              </p>
            </div>

            {/* Right Column - Key Areas */}
            <div className="space-y-6">
              <div className="p-6 bg-card border border-border rounded-lg card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Waves className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 font-mono">Audio DSP</h3>
                    <p className="text-muted-foreground">
                      Implementing frequency domain analysis and manipulation in C for real-time audio applications.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-card border border-border rounded-lg card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Sparkles className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 font-mono">Deep Learning</h3>
                    <p className="text-muted-foreground">
                      Building neural networks and recommendation systems with PyTorch and modern ML techniques.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-card border border-border rounded-lg card-hover">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Code2 className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 font-mono">Web Development</h3>
                    <p className="text-muted-foreground">
                      Creating responsive, modern web applications with focus on clean code and user experience.
                    </p>
                  </div>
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