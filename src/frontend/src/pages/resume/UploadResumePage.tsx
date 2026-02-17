// Resume upload page with form and preview modal
import React, { useState } from 'react';
import { ResumeUploadForm } from '../../components/resume/ResumeUploadForm';
import { ResumePreviewModal } from '../../components/resume/ResumePreviewModal';
import type { ResumeUploadResponse } from '../../types/resume';

export const UploadResumePage: React.FC = () => {
  const [previewResume, setPreviewResume] = useState<ResumeUploadResponse | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleUploadSuccess = (response: ResumeUploadResponse) => {
    if (response.preview) {
      setPreviewResume(response);
      setIsPreviewOpen(true);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Upload Resume</h1>
        <p className="text-muted-foreground">Add resumes to match against job postings</p>
      </div>

      <div className="max-w-2xl">
        <ResumeUploadForm onUploadSuccess={handleUploadSuccess} />
      </div>

      <ResumePreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        resume={previewResume}
      />
    </div>
  );
};
