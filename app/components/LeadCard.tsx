'use client';

import { Lead } from '../types';
import { MessageSquare, ExternalLink, TrendingUp, Users } from 'lucide-react';

interface LeadCardProps {
  lead: Lead;
  onViewDetails: (lead: Lead) => void;
  onGenerateMessage: (leadId: string) => void;
}

export default function LeadCard({ lead, onViewDetails, onGenerateMessage }: LeadCardProps) {
  const getScoreColor = (score: string) => {
    switch (score) {
      case 'hot': return 'bg-red-100 text-red-800 border-red-300';
      case 'warm': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'cold': return 'bg-blue-100 text-blue-800 border-blue-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-purple-100 text-purple-800';
      case 'contacted': return 'bg-blue-100 text-blue-800';
      case 'responded': return 'bg-green-100 text-green-800';
      case 'follow_up_sent': return 'bg-yellow-100 text-yellow-800';
      case 'converted': return 'bg-emerald-100 text-emerald-800';
      case 'not_interested': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatStatus = (status: string) => {
    return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-5 border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{lead.name}</h3>
          <p className="text-sm text-gray-500 capitalize">{lead.platform}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getScoreColor(lead.leadScore)}`}>
          {lead.leadScore.toUpperCase()}
        </div>
      </div>

      {lead.specialization && (
        <p className="text-sm text-gray-700 mb-2">
          <span className="font-medium">Specialization:</span> {lead.specialization}
        </p>
      )}

      <div className="flex gap-4 mb-3 text-sm text-gray-600">
        {lead.followersCount && (
          <div className="flex items-center gap-1">
            <Users size={14} />
            <span>{lead.followersCount.toLocaleString()}</span>
          </div>
        )}
        {lead.engagementRate && (
          <div className="flex items-center gap-1">
            <TrendingUp size={14} />
            <span>{lead.engagementRate}%</span>
          </div>
        )}
      </div>

      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{lead.notes}</p>

      <div className="flex items-center justify-between">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.responseStatus)}`}>
          {formatStatus(lead.responseStatus)}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => onGenerateMessage(lead.id)}
            className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm transition-colors"
          >
            <MessageSquare size={14} />
            Message
          </button>
          <button
            onClick={() => onViewDetails(lead)}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-600 text-white rounded-md hover:bg-gray-700 text-sm transition-colors"
          >
            <ExternalLink size={14} />
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
