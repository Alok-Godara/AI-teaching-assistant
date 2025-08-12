import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  showFooter?: boolean;
}

const Layout = ({ children, showFooter = true }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background-secondary">
      <main className="flex-1">
        {children}
      </main>
      
      {showFooter && (
        <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-4">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm text-muted-foreground">
              Powered by{' '}
              <span className="font-medium text-primary">AssemblyAI</span> &{' '}
              <span className="font-medium text-primary">Google AI</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              <a 
                href="https://ai-teaching-assistant-2.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                Visit Hosted App
              </a>
            </p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;