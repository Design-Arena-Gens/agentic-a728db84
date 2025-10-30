import { NextRequest, NextResponse } from 'next/server';
import { getLeadById } from '@/app/lib/leads';
import { generatePersonalizedMessage } from '@/app/lib/outreach';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { leadId, messageType } = body;

    const lead = getLeadById(leadId);
    if (!lead) {
      return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }

    const message = generatePersonalizedMessage(lead, messageType || 'initial');
    return NextResponse.json({ message });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
