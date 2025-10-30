export type LeadScore = 'hot' | 'warm' | 'cold';
export type LeadStatus = 'new' | 'contacted' | 'responded' | 'follow_up_sent' | 'converted' | 'not_interested';

export interface Lead {
  id: string;
  name: string;
  profileUrl: string;
  platform: 'instagram' | 'pinterest' | 'tiktok' | 'blog' | 'etsy' | 'other';
  leadScore: LeadScore;
  dateAdded: string;
  dateContacted?: string;
  messagesSent: number;
  responseStatus: LeadStatus;
  notes: string;
  followersCount?: number;
  engagementRate?: number;
  lastPost?: string;
  specialization?: string;
}

export interface OutreachMessage {
  leadId: string;
  message: string;
  timestamp: string;
  type: 'initial' | 'follow_up';
}

export interface KPIMetrics {
  totalLeads: number;
  hotLeads: number;
  warmLeads: number;
  coldLeads: number;
  contacted: number;
  responded: number;
  converted: number;
  responseRate: number;
  conversionRate: number;
  weeklyNewLeads: number;
}
