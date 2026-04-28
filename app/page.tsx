'use client';

import { useState } from 'react';
import { Sparkles, Zap, ArrowRight, Loader2 } from 'lucide-react';

export default function Home() {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5678/webhook-test/generate-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          resume_text: resume,
          job_description: jobDescription,
        }),
      });

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resume.pdf';
      a.click();
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(147, 51, 234, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)',
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-border/30 backdrop-blur-md sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-pulse-glow">
                <Sparkles className="w-6 h-6 text-accent-foreground" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Resume AI
              </h1>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-xs text-muted-foreground">
              <Zap className="w-3 h-3" />
              AI Powered
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-16 md:py-24">
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block mb-4 px-4 py-2 rounded-full border border-primary/30 bg-primary/10">
              <p className="text-xs font-semibold text-primary flex items-center gap-2">
                <Sparkles className="w-3 h-3" />
                INTELLIGENT MATCHING
              </p>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Tailor Your Resume <br />
              <span className="gradient-text">Instantly</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Leverage AI to match your resume with job descriptions. Our automation engine analyzes both documents and generates a perfectly tailored resume in seconds.
            </p>
          </div>

          {/* Form Section */}
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Resume Input */}
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="relative">
                <label className="block text-sm font-semibold mb-4 text-foreground flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">1</span>
                  Your Resume
                </label>
                <textarea
                  value={resume}
                  onChange={(e) => setResume(e.target.value)}
                  placeholder="Paste your current resume here..."
                  className="w-full h-64 px-6 py-4 rounded-xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300"
                />
                <div className="absolute -bottom-8 left-0 text-xs text-muted-foreground">
                  Include all your experience and skills
                </div>
              </div>
            </div>

            {/* Job Description Input */}
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="relative">
                <label className="block text-sm font-semibold mb-4 text-foreground flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">2</span>
                  Job Description
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description here..."
                  className="w-full h-64 px-6 py-4 rounded-xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all duration-300"
                />
                <div className="absolute -bottom-8 left-0 text-xs text-muted-foreground">
                  Requirements, skills, and desired qualifications
                </div>
              </div>
            </div>
          </form>

          {/* Submit Button */}
          <div className="flex justify-center mt-20 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={handleSubmit}
              disabled={!resume.trim() || !jobDescription.trim() || isLoading}
              className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-xl font-semibold text-accent-foreground bg-gradient-to-r from-primary via-primary to-accent hover:shadow-lg hover:shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative flex items-center gap-3">
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating Resume...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    <span>Generate Optimized Resume</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-6 mt-24 pt-24 border-t border-border/30">
            {[
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: 'AI-Powered Analysis',
                description: 'Advanced algorithms analyze resume and job requirements in real-time',
                delay: '0.4s',
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Instant Generation',
                description: 'Get your optimized resume in seconds, not hours',
                delay: '0.5s',
              },
              {
                icon: <ArrowRight className="w-6 h-6" />,
                title: 'Seamless Integration',
                description: 'Download and use immediately with perfect formatting',
                delay: '0.6s',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur hover:border-primary/50 hover:bg-card/80 transition-all duration-300 group animate-slide-up"
                style={{ animationDelay: feature.delay }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/20 text-primary flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border/30 mt-24 py-8 text-center text-sm text-muted-foreground">
          <p>Powered by AI automation • Secure & Private • No data stored</p>
        </footer>
      </div>
    </div>
  );
}
