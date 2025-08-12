import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Brain, FileText, Video, AudioLines, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import { useEffect } from 'react';
import { useTheme } from 'next-themes';

const Landing = () => {
  const { setTheme } = useTheme();

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }, [setTheme]);

  return (
    <Layout>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        {/* Header */}
  <header className="py-6 px-4 bg-card/30 backdrop-blur-sm border-b border-border/50">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-8 w-8 text-primary dark:text-primary-light" />
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                GenAI Teaching Assistant
              </span>
            </div>
            <div className="flex gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/register">
                <Button variant="hero" size="sm">Get Started</Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="container mx-auto text-center">
            <div className="max-w-4xl mx-auto">
              {/* Hero Badge */}
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in">
                <Sparkles className="h-4 w-4 text-primary dark:text-primary-light" />
                AI-Powered Learning Assistant
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent animate-fade-in">
                Turn Videos & PDFs into
                <br />
                <span className="text-primary dark:text-primary-light">Notes and Quizzes</span>
                <br />
                in Seconds
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in">
                Upload YouTube videos, audio files, or PDFs and instantly generate 
                comprehensive study notes and interactive quizzes using advanced AI.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-scale-in">
                <Link to="/register">
                  <Button variant="hero" size="lg" className="w-full py-2 sm:w-auto">
                    Start Learning
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="glass" size="lg" className="w-full py-2 sm:w-auto">
                    I Have an Account
                  </Button>
                </Link>
              </div>

              {/* Feature Icons */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                <div className="flex flex-col items-center p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
                  <Video className="h-12 w-12 text-primary dark:text-primary-light mb-4" />
                  <h3 className="font-semibold mb-2">YouTube Videos</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    Extract key insights from any YouTube video
                  </p>
                </div>
                
                <div className="flex flex-col items-center p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
                  <AudioLines className="h-12 w-12 text-accent dark:text-accent-light mb-4" />
                  <h3 className="font-semibold mb-2">Audio Files</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    Convert lectures and recordings to notes
                  </p>
                </div>
                
                <div className="flex flex-col items-center p-6 bg-card/50 backdrop-blur-sm rounded-xl border border-border/50 hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
                  <FileText className="h-12 w-12 text-primary-light dark:text-primary mb-4" />
                  <h3 className="font-semibold mb-2">PDF Documents</h3>
                  <p className="text-sm text-muted-foreground text-center">
                    Generate quizzes from research papers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Landing;