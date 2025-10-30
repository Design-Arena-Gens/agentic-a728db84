'use client';

import { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';

interface MessageModalProps {
  message: string;
  isOpen: boolean;
  onClose: () => void;
  leadName: string;
}

export default function MessageModal({ message, isOpen, onClose, leadName }: MessageModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full">
        <div className="border-b border-gray-200 p-6 flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Personalized Outreach Message</h2>
            <p className="text-sm text-gray-600 mt-1">For {leadName}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">{message}</pre>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Copied!' : 'Copy Message'}
            </button>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-4 text-center">
            Remember: Never send more than 2 messages without a response
          </p>
        </div>
      </div>
    </div>
  );
}
