'use client';

import { Lead } from '../types';
import { X, ExternalLink, Calendar, MessageSquare } from 'lucide-react';

interface LeadDetailsModalProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (leadId: string, status: Lead['responseStatus']) => void;
}

export default function LeadDetailsModal({ lead, isOpen, onClose, onUpdateStatus }: LeadDetailsModalProps) {
  if (!isOpen || !lead) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{lead.name}</h2>
            <a
              href={lead.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline flex items-center gap-1 text-sm mt-1"
            >
              View Profile <ExternalLink size={14} />
            </a>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <InfoField label="Platform" value={lead.platform} />
            <InfoField label="Lead Score" value={lead.leadScore.toUpperCase()} />
            <InfoField label="Followers" value={lead.followersCount?.toLocaleString() || 'N/A'} />
            <InfoField label="Engagement Rate" value={lead.engagementRate ? `${lead.engagementRate}%` : 'N/A'} />
            <InfoField label="Specialization" value={lead.specialization || 'N/A'} />
            <InfoField label="Messages Sent" value={lead.messagesSent.toString()} />
          </div>

          {lead.lastPost && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Latest Post</h3>
              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">{lead.lastPost}</p>
            </div>
          )}

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Notes</h3>
            <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">{lead.notes}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Date Added</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar size={16} />
                {new Date(lead.dateAdded).toLocaleDateString()}
              </div>
            </div>
            {lead.dateContacted && (
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Date Contacted</h3>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MessageSquare size={16} />
                  {new Date(lead.dateContacted).toLocaleDateString()}
                </div>
              </div>
            )}
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Update Status</h3>
            <select
              value={lead.responseStatus}
              onChange={(e) => onUpdateStatus(lead.id, e.target.value as Lead['responseStatus'])}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="responded">Responded</option>
              <option value="follow_up_sent">Follow-up Sent</option>
              <option value="converted">Converted</option>
              <option value="not_interested">Not Interested</option>
            </select>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-gray-500 uppercase mb-1">{label}</h3>
      <p className="text-sm text-gray-900 capitalize">{value}</p>
    </div>
  );
}
