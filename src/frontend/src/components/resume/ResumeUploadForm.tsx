// Resume upload form with file validation
import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { resumesApi } from '../../lib/api';
import { normalizeApiError } from '../../lib/errors/normalizeApiError';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LoadingButton } from '../common/LoadingButton';
import { Upload } from 'lucide-react';
import type { ResumeUploadResponse } from '../../types/resume';

interface ResumeUploadFormProps {
  onUploadSuccess?: (response: ResumeUploadResponse) => void;
}

export const ResumeUploadForm: React.FC<ResumeUploadFormProps> = ({ onUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const uploadMutation = useMutation({
    mutationFn: resumesApi.upload,
    onSuccess: (data) => {
      toast.success('Resume uploaded successfully!');
      setSelectedFile(null);
      onUploadSuccess?.(data);
    },
    onError: (error) => {
      const normalized = normalizeApiError(error);
      toast.error(normalized.message);
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['application/pdf', 'text/plain'];
    if (!validTypes.includes(file.type)) {
      toast.error('Please select a PDF or text file');
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFile) {
      toast.error('Please select a file');
      return;
    }

    uploadMutation.mutate(selectedFile);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Resume</CardTitle>
        <CardDescription>Upload a PDF or text file to match against job postings</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="resume-file">Resume File</Label>
            <Input
              id="resume-file"
              type="file"
              accept=".pdf,.txt"
              onChange={handleFileChange}
              disabled={uploadMutation.isPending}
            />
            {selectedFile && (
              <p className="text-sm text-muted-foreground">
                Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
              </p>
            )}
          </div>

          <LoadingButton
            type="submit"
            isLoading={uploadMutation.isPending}
            loadingText="Uploading..."
            className="w-full"
            disabled={!selectedFile}
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload Resume
          </LoadingButton>
        </form>
      </CardContent>
    </Card>
  );
};
