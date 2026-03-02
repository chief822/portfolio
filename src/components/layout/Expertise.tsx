import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Cpu, Brain } from 'lucide-react';

const Expertise = () => {
  const audioDSP = {
    icon: Cpu,
    title: 'Audio DSP',
    color: 'primary',
    skills: [
      {
        name: '1D FFT Implementation',
        description: 'Fast Fourier Transform for frequency analysis',
        code: 'fft_1d(signal, N)',
      },
      {
        name: 'Pitch Alteration',
        description: 'Time-stretch and pitch-shift algorithms',
        code: 'pitch_shift(audio, semitones)',
      },
      {
        name: 'Formant Manipulation',
        description: 'Vocal tract resonance modification',
        code: 'formant_shift(voice, ratio)',
      },
    ],
    languages: ['C', 'DSP Math'],
  };

  const deepLearning = {
    icon: Brain,
    title: 'Deep Learning',
    color: 'secondary',
    skills: [
      {
        name: 'Collaborative Filtering',
        description: 'Recommendation systems using matrix factorization and mixture models',
        code: 'predict_rating(user, item)',
      },
      {
        name: 'Deep Neural Networks',
        description: 'Multi-layer perceptrons and backpropagation',
        code: 'model.forward(x)',
      },
      {
        name: 'PyTorch Development',
        description: 'Building and training custom architectures',
        code: 'torch.nn.Module',
      },
    ],
    languages: ['Python', 'PyTorch', 'NumPy'],
  };

  const expertiseAreas = [audioDSP, deepLearning];

  return (
    <section id="expertise" className="py-20 lg:py-32 bg-card/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
              <span className="text-primary"># </span>
              Technical Expertise
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary via-secondary to-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Specialized knowledge in signal processing and machine learning, 
              learned through hands-on implementation and experimentation.
            </p>
          </div>

          {/* Expertise Cards */}
          <div className="grid lg:grid-cols-2 gap-8">
            {expertiseAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Card
                  key={area.title}
                  className="p-8 bg-card border-border card-hover"
                >
                  {/* Card Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 bg-${area.color}/10 rounded-lg`}>
                      <Icon className={`w-8 h-8 text-${area.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold font-mono">{area.title}</h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-6 mb-6">
                    {area.skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <h4 className="text-lg font-semibold text-foreground">
                          {skill.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {skill.description}
                        </p>
                        <code className="block bg-background border border-border rounded px-3 py-2 text-sm font-mono text-primary">
                          {skill.code}
                        </code>
                      </div>
                    ))}
                  </div>

                  {/* Languages */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex flex-wrap gap-2">
                      {area.languages.map((lang) => (
                        <Badge
                          key={lang}
                          variant="secondary"
                          className="font-mono bg-background border border-border"
                        >
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Additional Skills */}
          <div className="mt-12 p-8 bg-card border border-border rounded-lg">
            <h3 className="text-xl font-bold mb-4 font-mono">
              <span className="text-primary">// </span>
              Additional Technical Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                'React',
                'TypeScript',
                'Node.js',
                'Git',
                'Linux',
                'Algorithm Design',
                'Mathematics',
                'Data Structures',
                'Performance Optimization',
                'Technical Writing',
              ].map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="font-mono border-primary/50 text-primary hover:bg-primary/10"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;