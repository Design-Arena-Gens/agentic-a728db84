'use client';

import { useState, useEffect } from 'react';
import { Lead, KPIMetrics } from './types';
import KPIDashboard from './components/KPIDashboard';
import LeadCard from './components/LeadCard';
import LeadDetailsModal from './components/LeadDetailsModal';
import MessageModal from './components/MessageModal';
import { Search, Plus, Filter, Sparkles } from 'lucide-react';

export default function Home() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [metrics, setMetrics] = useState<KPIMetrics | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterScore, setFilterScore] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [currentLeadName, setCurrentLeadName] = useState('');

  useEffect(() => {
    fetchLeads();
    fetchMetrics();
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await fetch('/api/leads');
      const data = await response.json();
      setLeads(data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    }
  };

  const fetchMetrics = async () => {
    try {
      const response = await fetch('/api/leads?action=metrics');
      const data = await response.json();
      setMetrics(data);
    } catch (error) {
      console.error('Error fetching metrics:', error);
    }
  };

  const handleViewDetails = (lead: Lead) => {
    setSelectedLead(lead);
    setIsDetailsModalOpen(true);
  };

  const handleGenerateMessage = async (leadId: string) => {
    try {
      const lead = leads.find(l => l.id === leadId);
      if (!lead) return;

      const response = await fetch('/api/outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId, messageType: 'initial' }),
      });

      const data = await response.json();
      setGeneratedMessage(data.message);
      setCurrentLeadName(lead.name);
      setIsMessageModalOpen(true);

      // Update lead status to contacted
      await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          responseStatus: 'contacted',
          dateContacted: new Date().toISOString(),
          messagesSent: lead.messagesSent + 1,
        }),
      });

      fetchLeads();
      fetchMetrics();
    } catch (error) {
      console.error('Error generating message:', error);
    }
  };

  const handleUpdateStatus = async (leadId: string, status: Lead['responseStatus']) => {
    try {
      await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ responseStatus: status }),
      });

      fetchLeads();
      fetchMetrics();
      setIsDetailsModalOpen(false);
    } catch (error) {
      console.error('Error updating lead status:', error);
    }
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.specialization?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filterScore === 'all' || lead.leadScore === filterScore;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="text-blue-600" size={32} />
                Bake Cake Lead Generation
              </h1>
              <p className="text-gray-600 mt-1">AI-Powered Lead Discovery & Outreach</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {metrics && <KPIDashboard metrics={metrics} />}

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search leads by name, platform, or specialization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterScore}
                onChange={(e) => setFilterScore(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Scores</option>
                <option value="hot">Hot</option>
                <option value="warm">Warm</option>
                <option value="cold">Cold</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">
            Leads ({filteredLeads.length})
          </h2>
        </div>

        {filteredLeads.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">No leads found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLeads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onViewDetails={handleViewDetails}
                onGenerateMessage={handleGenerateMessage}
              />
            ))}
          </div>
        )}
      </main>

      <LeadDetailsModal
        lead={selectedLead}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        onUpdateStatus={handleUpdateStatus}
      />

      <MessageModal
        message={generatedMessage}
        isOpen={isMessageModalOpen}
        onClose={() => setIsMessageModalOpen(false)}
        leadName={currentLeadName}
      />
    </div>
  );
}
