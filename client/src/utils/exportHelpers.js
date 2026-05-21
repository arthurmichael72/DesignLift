/**
 * Helpers for exporting files and interacting with clipboard
 */
import { saveAs } from 'file-saver';

export const downloadFile = (content, filename, mimeType = 'text/plain') => {
  const blob = new Blob([content], { type: mimeType });
  saveAs(blob, filename);
};

export const copyToClipboard = async (content) => {
  try {
    await navigator.clipboard.writeText(content);
    return true;
  } catch (err) {
    console.error('Failed to copy!', err);
    return false;
  }
};

export const generateFilename = (format, extension) => {
  const timestamp = new Date().toISOString().split('T')[0];
  return `designlift-tokens-${timestamp}.${extension}`;
};
