import { Lead, LeadScore, KPIMetrics } from '../types';

// In-memory storage (replace with database in production)
let leadsDatabase: Lead[] = [];

export function addLead(lead: Omit<Lead, 'id' | 'dateAdded' | 'messagesSent'>): Lead {
  const newLead: Lead = {
    ...lead,
    id: generateId(),
    dateAdded: new Date().toISOString(),
    messagesSent: 0,
  };
  leadsDatabase.push(newLead);
  return newLead;
}

export function getAllLeads(): Lead[] {
  return leadsDatabase.sort((a, b) =>
    new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
  );
}

export function getLeadById(id: string): Lead | undefined {
  return leadsDatabase.find(lead => lead.id === id);
}

export function updateLead(id: string, updates: Partial<Lead>): Lead | null {
  const index = leadsDatabase.findIndex(lead => lead.id === id);
  if (index === -1) return null;

  leadsDatabase[index] = { ...leadsDatabase[index], ...updates };
  return leadsDatabase[index];
}

export function deleteLead(id: string): boolean {
  const index = leadsDatabase.findIndex(lead => lead.id === id);
  if (index === -1) return false;

  leadsDatabase.splice(index, 1);
  return true;
}

export function getKPIMetrics(): KPIMetrics {
  const totalLeads = leadsDatabase.length;
  const hotLeads = leadsDatabase.filter(l => l.leadScore === 'hot').length;
  const warmLeads = leadsDatabase.filter(l => l.leadScore === 'warm').length;
  const coldLeads = leadsDatabase.filter(l => l.leadScore === 'cold').length;
  const contacted = leadsDatabase.filter(l => l.messagesSent > 0).length;
  const responded = leadsDatabase.filter(l => l.responseStatus === 'responded' || l.responseStatus === 'converted').length;
  const converted = leadsDatabase.filter(l => l.responseStatus === 'converted').length;

  const responseRate = contacted > 0 ? (responded / contacted) * 100 : 0;
  const conversionRate = contacted > 0 ? (converted / contacted) * 100 : 0;

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const weeklyNewLeads = leadsDatabase.filter(l =>
    new Date(l.dateAdded) >= oneWeekAgo
  ).length;

  return {
    totalLeads,
    hotLeads,
    warmLeads,
    coldLeads,
    contacted,
    responded,
    converted,
    responseRate: Math.round(responseRate * 10) / 10,
    conversionRate: Math.round(conversionRate * 10) / 10,
    weeklyNewLeads,
  };
}

export function searchLeads(query: string): Lead[] {
  const lowerQuery = query.toLowerCase();
  return leadsDatabase.filter(lead =>
    lead.name.toLowerCase().includes(lowerQuery) ||
    lead.platform.toLowerCase().includes(lowerQuery) ||
    lead.specialization?.toLowerCase().includes(lowerQuery) ||
    lead.notes.toLowerCase().includes(lowerQuery)
  );
}

function generateId(): string {
  return `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Generate sample leads for demo
export function initializeSampleLeads() {
  if (leadsDatabase.length > 0) return;

  const sampleLeads = [
    {
      name: "Sarah's Sourdough Studio",
      profileUrl: "https://instagram.com/sarahssourdough",
      platform: 'instagram' as const,
      leadScore: 'hot' as LeadScore,
      responseStatus: 'new' as const,
      notes: "Posts daily artisan sourdough content, 12K followers, high engagement",
      followersCount: 12400,
      engagementRate: 8.5,
      specialization: "Artisan Sourdough",
      lastPost: "Beautiful scoring on rustic sourdough batard"
    },
    {
      name: "The Baker's Bench",
      profileUrl: "https://pinterest.com/thebakersbench",
      platform: 'pinterest' as const,
      leadScore: 'hot' as LeadScore,
      responseStatus: 'contacted' as const,
      dateContacted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      notes: "Product review board with 50K monthly viewers",
      followersCount: 8900,
      engagementRate: 12.3,
      specialization: "Product Reviews & Tutorials"
    },
    {
      name: "Emma's Cake Creations",
      profileUrl: "https://instagram.com/emmascakes",
      platform: 'instagram' as const,
      leadScore: 'warm' as LeadScore,
      responseStatus: 'responded' as const,
      dateContacted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      notes: "Specializes in wedding cakes, interested in precision tools",
      followersCount: 5600,
      engagementRate: 6.2,
      specialization: "Cake Decorating"
    },
    {
      name: "Pastry Chef Mike",
      profileUrl: "https://tiktok.com/@pastrychefmike",
      platform: 'tiktok' as const,
      leadScore: 'hot' as LeadScore,
      responseStatus: 'new' as const,
      notes: "Professional pastry chef, creates viral baking videos",
      followersCount: 45000,
      engagementRate: 15.7,
      specialization: "Professional Pastries"
    },
    {
      name: "Home Baking Blog",
      profileUrl: "https://homebakingblog.com",
      platform: 'blog' as const,
      leadScore: 'warm' as LeadScore,
      responseStatus: 'follow_up_sent' as const,
      dateContacted: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      notes: "Monthly product roundups, 20K monthly visitors",
      specialization: "Baking Reviews & Recipes"
    },
    {
      name: "Sweet Treats by Lisa",
      profileUrl: "https://etsy.com/shop/sweettreatsbyLisa",
      platform: 'etsy' as const,
      leadScore: 'warm' as LeadScore,
      responseStatus: 'converted' as const,
      dateContacted: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      notes: "Small batch cookie business, used discount code WELCOME15",
      specialization: "Cookie Decoration"
    },
    {
      name: "Breadit Bakery",
      profileUrl: "https://instagram.com/breaditbakery",
      platform: 'instagram' as const,
      leadScore: 'cold' as LeadScore,
      responseStatus: 'new' as const,
      notes: "Inconsistent posting, small audience",
      followersCount: 780,
      engagementRate: 2.1,
      specialization: "Bread Baking"
    },
    {
      name: "Julia's Patisserie",
      profileUrl: "https://instagram.com/juliaspatisserie",
      platform: 'instagram' as const,
      leadScore: 'hot' as LeadScore,
      responseStatus: 'contacted' as const,
      dateContacted: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      notes: "French pastry specialist, recently posted about needing new tools",
      followersCount: 18500,
      engagementRate: 9.8,
      specialization: "French Pastries"
    },
    {
      name: "Baking with Grace",
      profileUrl: "https://pinterest.com/bakingwithgrace",
      platform: 'pinterest' as const,
      leadScore: 'warm' as LeadScore,
      responseStatus: 'new' as const,
      notes: "Tutorial-focused content creator",
      followersCount: 3200,
      engagementRate: 5.5,
      specialization: "Baking Tutorials"
    },
    {
      name: "The Cookie Architect",
      profileUrl: "https://instagram.com/thecookiearchitect",
      platform: 'instagram' as const,
      leadScore: 'hot' as LeadScore,
      responseStatus: 'responded' as const,
      dateContacted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      notes: "Architectural cookie designs, very interested in precision cutters",
      followersCount: 22000,
      engagementRate: 11.2,
      specialization: "Cookie Art"
    }
  ];

  sampleLeads.forEach(lead => addLead(lead));
}
