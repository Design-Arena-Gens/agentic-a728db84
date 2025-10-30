import { Lead } from '../types';

export interface MessageTemplate {
  influencer: string;
  enthusiast: string;
  professional: string;
  followUp: string;
}

export function generatePersonalizedMessage(lead: Lead, messageType: 'initial' | 'follow_up' = 'initial'): string {
  if (messageType === 'follow_up') {
    return generateFollowUpMessage(lead);
  }

  const templates = getMessageTemplates(lead);

  if (lead.followersCount && lead.followersCount > 10000) {
    return templates.influencer;
  } else if (lead.specialization?.toLowerCase().includes('professional') || lead.platform === 'etsy') {
    return templates.professional;
  } else {
    return templates.enthusiast;
  }
}

function getMessageTemplates(lead: Lead): MessageTemplate {
  const compliment = generateCompliment(lead);
  const productOffer = getProductOffer(lead);

  return {
    influencer: `Hi ${lead.name}! ${compliment}

We're Bake Cake, and we create premium baking tools designed for people who are as passionate about the craft as you are. ${productOffer}

Would love to hear your thoughts—no strings attached!

Best,
Bake Cake Team`,

    enthusiast: `Hi ${lead.name}! ${compliment}

I'm reaching out from Bake Cake because we think you'd love our precision baking tools. As a fellow baking enthusiast, we'd like to offer you 15% off your first order with code WELCOME15.

Check us out and let us know what you think!

Happy baking,
Bake Cake Team`,

    professional: `Hi ${lead.name}, ${compliment}

We're Bake Cake, specializing in professional-grade baking tools built to withstand daily use. We'd be happy to offer you a professional discount to see if our products meet your standards.

Interested in learning more?

Best regards,
Bake Cake Team`,

    followUp: `Hi ${lead.name}, just circling back on my previous message. Would you be interested in learning more about our baking tools?

No worries if not—just wanted to follow up!

Best,
Bake Cake Team`
  };
}

function generateCompliment(lead: Lead): string {
  const compliments = [
    `I was blown away by your ${lead.specialization || 'baking'} work—your attention to detail is incredible!`,
    `Your recent post about ${lead.lastPost || 'your baking creations'} was absolutely stunning!`,
    `I've been following your ${lead.specialization || 'baking'} journey and your skills are truly impressive!`,
    `The quality of your ${lead.specialization || 'baked goods'} really stands out—you clearly care about the craft!`,
    `Your creative approach to ${lead.specialization || 'baking'} is so inspiring!`
  ];

  if (lead.lastPost) {
    return `I was so impressed by "${lead.lastPost}"—the attention to detail is remarkable!`;
  }

  return compliments[Math.floor(Math.random() * compliments.length)];
}

function getProductOffer(lead: Lead): string {
  if (lead.followersCount && lead.followersCount > 10000) {
    return "We'd love to send you some of our tools to try out with your amazing recipes. If you love them, perhaps we could collaborate in the future.";
  } else if (lead.platform === 'etsy' || lead.specialization?.toLowerCase().includes('professional')) {
    return "We offer professional-grade tools with a special discount for baking professionals like yourself.";
  } else {
    return "We're offering a special 15% discount for passionate bakers like you (code: WELCOME15).";
  }
}

function generateFollowUpMessage(lead: Lead): string {
  return `Hi ${lead.name}, just circling back on my previous message about Bake Cake's baking tools.

Would you be interested in learning more? No worries if the timing isn't right—just wanted to follow up!

Best,
Bake Cake Team`;
}

export function shouldSendFollowUp(lead: Lead): boolean {
  if (lead.messagesSent >= 2) return false;
  if (!lead.dateContacted) return false;
  if (lead.responseStatus !== 'contacted' && lead.responseStatus !== 'new') return false;

  const daysSinceContact = Math.floor(
    (Date.now() - new Date(lead.dateContacted).getTime()) / (1000 * 60 * 60 * 24)
  );

  return daysSinceContact >= 5;
}
