import React, { useState, useCallback } from 'react';
import { useDropzone, type DropEvent, type FileRejection } from 'react-dropzone';

export interface FilePreview {
  name: string;
  size: number;
  type: string;
  lastModified: number;
}

export const useFileHandling = () => {
  const [files, setFiles] = useState<FilePreview[]>([]);

  const onDrop = useCallback((acceptedFiles: File[], _fileRejections: FileRejection[], event: DropEvent) => {
    // Crucial: Stop propagation to prevent Golden Layout from interpreting this as a panel drag
    if (event && 'stopPropagation' in event) {
      event.stopPropagation();
    }

    if (acceptedFiles.length > 0) {
      const newFiles = acceptedFiles.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      }));
      setFiles(prev => [...prev, ...newFiles]);
      console.log('Files dropped:', newFiles);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    noClick: true, // Disable click-to-open dialog, we only want drag & drop
    noKeyboard: true,
    onDragEnter: (e) => {
      e.stopPropagation(); // Prevent Golden Layout interference
    },
    onDragOver: (e) => {
      e.stopPropagation(); // Prevent Golden Layout interference
    },
    onDragLeave: (e) => {
      e.stopPropagation(); // Prevent Golden Layout interference
    }
  });

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    if (e.clipboardData.files && e.clipboardData.files.length > 0) {
      e.preventDefault();
      const newFiles = Array.from(e.clipboardData.files).map(file => ({
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      }));
      setFiles(prev => [...prev, ...newFiles]);
      console.log('Files pasted:', newFiles);
    }
  }, []);

  return {
    files,
    isDragging: isDragActive,
    getRootProps,
    getInputProps,
    pasteEvents: {
      onPaste: handlePaste
    }
  };
};
