// Optional modal for resume preview
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ResumeUploadResponse } from '../../types/resume';

interface ResumePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  resume: ResumeUploadResponse | null;
}

export const ResumePreviewModal: React.FC<ResumePreviewModalProps> = ({
  isOpen,
  onClose,
  resume,
}) => {
  if (!resume) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Resume Preview</DialogTitle>
          <DialogDescription>
            {resume.filename} - Uploaded {new Date(resume.uploaded_at).toLocaleString()}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-96 rounded border p-4">
          {resume.preview ? (
            <pre className="whitespace-pre-wrap text-sm">{resume.preview}</pre>
          ) : (
            <p className="text-muted-foreground">No preview available</p>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
