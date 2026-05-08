import { chatIntents } from './intents';

export function findResponse(userMessage: string): { response: string; quickReplies?: string[] } {
  const message = userMessage.toLowerCase();
  
  for (const intent of chatIntents) {
    for (const pattern of intent.patterns) {
      if (message.includes(pattern)) {
        return { response: intent.response, quickReplies: intent.quickReplies };
      }
    }
  }
  
  return {
    response: "Thank you for your question. For detailed information about treatments, costs, or to schedule a consultation, please call +91-987-463-3896 or book an appointment online. Dr. Saha's team is happy to assist you with any queries.",
    quickReplies: ['Book Appointment', 'View Treatments', 'Contact Us'],
  };
}

export function getWelcomeMessage(): { response: string; quickReplies?: string[] } {
  return {
    response: "Hello! I'm Dr. Saha's virtual assistant. I can help you with:\n• Treatment information and options\n• Booking appointments\n• Location and contact details\n• Costs and credentials\n\nHow can I assist you today?",
    quickReplies: ['Book Appointment', 'View Treatments', 'Contact Info'],
  };
}