import { NextRequest, NextResponse } from 'next/server';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// Simulate intelligent AI responses
function generateResponse(userMessage: string, history: Message[]): string {
  const lowerMessage = userMessage.toLowerCase();

  // Business-specific responses
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('pricing')) {
    return "Our pricing is flexible and scales with your needs. We offer three tiers: Starter at $99/month for small businesses, Professional at $299/month for growing companies, and Enterprise with custom pricing for large organizations. Each plan includes different conversation limits and features. Would you like more details about a specific plan?";
  }

  if (lowerMessage.includes('feature') || lowerMessage.includes('what can you do') || lowerMessage.includes('capabilities')) {
    return "I can help your business with:\n\n• 24/7 customer support automation\n• Product inquiries and recommendations\n• Order tracking and status updates\n• Appointment scheduling\n• Lead qualification\n• FAQ responses\n• Multi-language support\n• Integration with your existing systems\n\nWhat specific capability interests you most?";
  }

  if (lowerMessage.includes('order') || lowerMessage.includes('track') || lowerMessage.includes('delivery')) {
    return "I can help you track orders! To check your order status, I'll need your order number. It's typically a 6-10 digit number that was sent to your email after purchase. Once you provide it, I can give you real-time updates on your delivery status, estimated arrival time, and shipping carrier information.";
  }

  if (lowerMessage.includes('return') || lowerMessage.includes('refund')) {
    return "Our return policy allows returns within 30 days of purchase for a full refund. Items must be unused and in original packaging. To start a return, I can:\n\n1. Generate a return shipping label\n2. Process your refund request\n3. Arrange pickup if needed\n\nWould you like to proceed with a return?";
  }

  if (lowerMessage.includes('support') || lowerMessage.includes('help') || lowerMessage.includes('problem') || lowerMessage.includes('issue')) {
    return "I'm here to help resolve any issues you're experiencing. I can assist with:\n\n• Technical problems\n• Account access\n• Billing questions\n• Product issues\n• Service inquiries\n\nCould you please describe the specific issue you're facing so I can provide the best solution?";
  }

  if (lowerMessage.includes('integration') || lowerMessage.includes('api') || lowerMessage.includes('connect')) {
    return "Our AI agents seamlessly integrate with popular business tools including:\n\n• CRM systems (Salesforce, HubSpot)\n• E-commerce platforms (Shopify, WooCommerce)\n• Communication tools (Slack, Teams)\n• Help desk software (Zendesk, Intercom)\n• Custom APIs\n\nWe provide RESTful APIs and webhooks for easy integration. Our team can help set up custom integrations for your specific needs. Which platforms are you looking to integrate with?";
  }

  if (lowerMessage.includes('demo') || lowerMessage.includes('trial') || lowerMessage.includes('test')) {
    return "Great! You're already experiencing our demo right now. If you'd like to:\n\n• Start a free 14-day trial with full features\n• Schedule a personalized demo with our team\n• Test with your own business data\n• See integration options\n\nI can connect you with our sales team or set up a trial account immediately. What would you prefer?";
  }

  if (lowerMessage.includes('security') || lowerMessage.includes('data') || lowerMessage.includes('privacy')) {
    return "Security and privacy are our top priorities:\n\n• Enterprise-grade encryption (AES-256)\n• SOC 2 Type II certified\n• GDPR and CCPA compliant\n• Regular security audits\n• Data hosted in secure cloud infrastructure\n• No data shared with third parties\n• Optional on-premise deployment\n\nYour customer data is always protected and you maintain full control. Would you like more information about our security measures?";
  }

  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "Hello! Welcome to AgentPro. I'm here to demonstrate how our AI agents can help automate and scale your business operations. I can answer questions about our features, pricing, integrations, or help you get started with a trial. What would you like to know?";
  }

  if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
    return "You're very welcome! I'm always here to help. If you have any other questions about our AI agent platform or would like to start a trial, just let me know. Have a great day!";
  }

  if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
    return "Thank you for exploring AgentPro! If you'd like to continue this conversation or start implementing AI agents for your business, you can reach out anytime. Have a wonderful day!";
  }

  // Default intelligent response
  const responses = [
    "That's a great question! Our AI agents are designed to handle complex business scenarios like this. Could you provide more specific details so I can give you the most accurate information?",
    "I'd be happy to help with that. Our platform is built to address exactly these kinds of business needs. Let me connect you with more information about how we can solve this for you.",
    "This is something our AI agents excel at. Based on what you've described, I can explain how our solution would work for your specific use case. Would you like to hear more about the implementation process?",
    "Great inquiry! Many of our clients had similar questions before implementing our AI agents. I can share how we've helped businesses like yours achieve their goals. What industry are you in?"
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Invalid message' },
        { status: 400 }
      );
    }

    // Simulate processing time for realism
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

    const response = generateResponse(message, history || []);

    return NextResponse.json({ message: response });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
