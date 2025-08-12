import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube, HelpCircle, Loader2, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import FileUpload from './FileUpload';

const GenerateQuiz = () => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuiz, setGeneratedQuiz] = useState<any[]>([]);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!youtubeUrl && !selectedFile) {
      toast({
        title: "Input required",
        description: "Please provide either a YouTube URL or upload a file.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setGeneratedQuiz([]);

    try {
      // Simulate API call
      setTimeout(() => {
        const sampleQuiz = [
          {
            question: "What is the primary purpose of machine learning in artificial intelligence?",
            options: [
              "To replace human intelligence completely",
              "To enable computers to learn and improve from experience without explicit programming",
              "To create robots that look like humans",
              "To make computers faster at calculations"
            ],
            correct: 1,
            explanation: "Machine learning allows computers to learn patterns from data and improve their performance on tasks without being explicitly programmed for each specific scenario."
          },
          {
            question: "Which of the following is NOT a common type of machine learning?",
            options: [
              "Supervised Learning",
              "Unsupervised Learning",
              "Reinforcement Learning",
              "Deterministic Learning"
            ],
            correct: 3,
            explanation: "Deterministic Learning is not a recognized category of machine learning. The main types are supervised, unsupervised, and reinforcement learning."
          },
          {
            question: "What is the main advantage of deep learning over traditional machine learning?",
            options: [
              "It uses less computational power",
              "It can automatically learn hierarchical representations from raw data",
              "It requires less training data",
              "It is easier to interpret"
            ],
            correct: 1,
            explanation: "Deep learning excels at automatically discovering complex patterns and hierarchical representations in raw data without manual feature engineering."
          },
          {
            question: "In supervised learning, what is the role of labeled training data?",
            options: [
              "To test the final model performance",
              "To provide examples of input-output pairs for the algorithm to learn from",
              "To validate the model's accuracy",
              "To reduce overfitting"
            ],
            correct: 1,
            explanation: "Labeled training data provides the algorithm with examples of correct input-output relationships, allowing it to learn patterns and make predictions on new, unseen data."
          },
          {
            question: "What is overfitting in machine learning?",
            options: [
              "When a model performs well on both training and test data",
              "When a model is too simple to capture underlying patterns",
              "When a model memorizes training data but fails to generalize to new data",
              "When a model trains too quickly"
            ],
            correct: 2,
            explanation: "Overfitting occurs when a model learns the training data too well, including noise and irrelevant details, resulting in poor performance on new, unseen data."
          }
        ];

        setGeneratedQuiz(sampleQuiz);
        setIsGenerating(false);
        
        toast({
          title: "Quiz generated successfully!",
          description: `Your quiz with ${sampleQuiz.length} questions is ready.`,
        });
      }, 3000);
    } catch (error) {
      setIsGenerating(false);
      toast({
        title: "Generation failed",
        description: "There was an error generating your quiz. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">Generate Quiz</h2>
        <p className="text-muted-foreground">
          Create interactive quizzes from YouTube videos, audio files, or PDF documents.
        </p>
      </div>

      {/* Input Section */}
      <Card className="shadow-medium border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            Content Input
          </CardTitle>
          <CardDescription>
            Choose your content source: paste a YouTube URL or upload a file.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* YouTube URL Input */}
          <div className="space-y-2">
            <Label htmlFor="youtube-url" className="flex items-center gap-2">
              <Youtube className="h-4 w-4 text-red-500" />
              YouTube URL
            </Label>
            <Input
              id="youtube-url"
              type="url"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="font-mono text-sm"
            />
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-2">
            <Label>Upload File</Label>
            <FileUpload
              onFileSelect={setSelectedFile}
              selectedFile={selectedFile}
            />
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || (!youtubeUrl && !selectedFile)}
            variant="hero"
            size="lg"
            className="w-full"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                Generating Quiz...
              </>
            ) : (
              <>
                <HelpCircle className="h-4 w-4 mr-2" />
                Generate Quiz
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Quiz Display */}
      {generatedQuiz.length > 0 && (
        <Card className="shadow-medium border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Generated Quiz
            </CardTitle>
            <CardDescription>
              Your interactive quiz is ready. Test your knowledge with these questions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {generatedQuiz.map((item, index) => (
                <div key={index} className="bg-muted/30 rounded-lg p-6">
                  <div className="mb-4">
                    <h3 className="font-semibold text-lg mb-2">
                      Question {index + 1}
                    </h3>
                    <p className="text-foreground">{item.question}</p>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    {item.options.map((option: string, optionIndex: number) => (
                      <div
                        key={optionIndex}
                        className={`
                          p-3 rounded-lg border transition-colors
                          ${optionIndex === item.correct
                            ? 'bg-green-50 border-green-200 text-green-800'
                            : 'bg-card border-border'
                          }
                        `}
                      >
                        <span className="font-medium mr-2">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>
                        {option}
                        {optionIndex === item.correct && (
                          <span className="ml-2 text-green-600 text-sm font-medium">
                            ✓ Correct
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-blue-800 text-sm">
                      <span className="font-medium">Explanation:</span> {item.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex gap-2">
              <Button variant="outline">
                Export Quiz
              </Button>
              <Button variant="ghost">
                Generate More Questions
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default GenerateQuiz;