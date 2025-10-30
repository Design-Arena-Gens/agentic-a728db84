import { NextRequest, NextResponse } from 'next/server';
import { getAllLeads, addLead, getKPIMetrics, initializeSampleLeads } from '@/app/lib/leads';

// Initialize sample data
initializeSampleLeads();

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const action = searchParams.get('action');

  if (action === 'metrics') {
    const metrics = getKPIMetrics();
    return NextResponse.json(metrics);
  }

  const leads = getAllLeads();
  return NextResponse.json(leads);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newLead = addLead(body);
    return NextResponse.json(newLead, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
