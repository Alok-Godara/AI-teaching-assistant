import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Youtube, FileText, Loader2, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import FileUpload from './FileUpload';

const GenerateNotes = () => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedNotes, setGeneratedNotes] = useState('');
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
    setGeneratedNotes('');

    try {
      // Simulate API call
      setTimeout(() => {
        const sampleNotes = `# Generated Study Notes

## Overview
This content covers key concepts and important information extracted from your ${selectedFile ? 'uploaded file' : 'YouTube video'}.

## Key Points

### Main Topics
- **Topic 1**: Fundamental principles and core concepts that form the foundation of understanding
- **Topic 2**: Advanced techniques and methodologies for practical application
- **Topic 3**: Real-world examples and case studies demonstrating implementation

### Important Details
1. **Concept A**: Detailed explanation of the first major concept, including its significance and applications
2. **Concept B**: Comprehensive breakdown of the second important concept with supporting evidence
3. **Concept C**: Analysis of the third concept and its relationship to other topics

## Summary
The content provides a comprehensive overview of the subject matter, offering both theoretical foundation and practical insights. Key takeaways include understanding the fundamental principles, recognizing practical applications, and identifying areas for further study.

## Additional Resources
- Further reading suggestions based on the content
- Related topics for extended learning
- Practice exercises and application opportunities`;

        setGeneratedNotes(sampleNotes);
        setIsGenerating(false);
        
        toast({
          title: "Notes generated successfully!",
          description: "Your study notes are ready for review.",
        });
      }, 3000);
    } catch (error) {
      setIsGenerating(false);
      toast({
        title: "Generation failed",
        description: "There was an error generating your notes. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">Generate Notes</h2>
        <p className="text-muted-foreground">
          Create comprehensive study notes from YouTube videos, audio files, or PDF documents.
        </p>
      </div>

      {/* Input Section */}
      <Card className="shadow-medium border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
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
                Generating Notes...
              </>
            ) : (
              <>
                <FileText className="h-4 w-4 mr-2" />
                Generate Notes
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Notes Display */}
      {generatedNotes && (
        <Card className="shadow-medium border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Generated Notes
            </CardTitle>
            <CardDescription>
              Your comprehensive study notes are ready. You can copy, edit, or save them.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 rounded-lg p-6 max-h-96 overflow-y-auto">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed font-medium">
                {generatedNotes}
              </pre>
            </div>
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                onClick={() => navigator.clipboard.writeText(generatedNotes)}
              >
                Copy Notes
              </Button>
              <Button variant="ghost">
                Download as PDF
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default GenerateNotes;