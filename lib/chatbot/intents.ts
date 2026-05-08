export interface ChatIntent {
  patterns: string[];
  response: string;
  quickReplies?: string[];
}

export const chatIntents: ChatIntent[] = [
  {
    patterns: ['appointment', 'book', 'schedule', 'consultation', 'visit', 'meeting'],
    response: 'You can book an appointment with Dr. Saha by calling +91-987-463-3896 or using the booking form on our website. Consultations are available in-person at Apollo Hospital Kolkata or online. Mon-Sat, 10 AM - 6 PM.',
    quickReplies: ['Book Appointment', 'View Location', 'Call Now'],
  },
  {
    patterns: ['rhinoplasty', 'nose', 'nose job', 'nasal', 'deviated septum', 'dorsal hump', 'saddle nose', 'cleft nose'],
    response: 'Dr. Saha specializes in advanced rhinoplasty including revision rhinoplasty, cleft nose deformity correction, and saddle nose repair. He uses regenerative techniques for natural-looking results with faster recovery. Would you like to learn more about rhinoplasty options?',
    quickReplies: ['Rhinoplasty Details', 'Book Consultation', 'View Before/After'],
  },
  {
    patterns: ['breast', 'augmentation', 'reduction', 'reconstruction', 'mammoplasty'],
    response: 'Dr. Saha offers comprehensive breast surgery including augmentation, reduction, and cancer reconstruction. Using RegeneraPrecision techniques, he ensures minimal scarring and natural results. Consultations include detailed assessment and personalized treatment planning.',
    quickReplies: ['Breast Surgery Info', 'Book Consultation', 'View Results'],
  },
  {
    patterns: ['facelift', 'botox', 'filler', 'wrinkle', 'rejuvenation', 'facelift', 'aging'],
    response: 'Non-surgical options include Botox, dermal fillers, and PRP therapy for facial rejuvenation. Dr. Saha also performs surgical facelifts with regenerative support for longer-lasting, natural results. Book a consultation to discuss your options.',
    quickReplies: ['Non-Surgical Options', 'Book Consultation', 'View Before/After'],
  },
  {
    patterns: ['liposuction', 'tummy tuck', 'abdominoplasty', 'body contouring', 'gynecomastia', 'body'],
    response: 'Body contouring procedures include liposuction, tummy tuck, and gynecomastia correction. Dr. Saha uses minimally invasive techniques for faster recovery and minimal scarring. Would you like to schedule a consultation?',
    quickReplies: ['Body Surgery Info', 'Book Consultation', 'View Results'],
  },
  {
    patterns: ['fingertip', 'finger', 'hand', 'regeneration', 'regenerate', 'amputation', 'microsurgery'],
    response: 'Dr. Saha is a pioneer in fingertip regeneration using RegeneraPrecision techniques. His groundbreaking research has been published in the Journal of American College of Surgeons. Patients have regained full function even after severe injuries. Would you like to hear more about this revolutionary treatment?',
    quickReplies: ['Regeneration Details', 'View Case Study', 'Book Consultation'],
  },
  {
    patterns: ['scar', 'keloid', 'burn', 'wound', 'ulcer', 'diabetic foot'],
    response: 'Dr. Saha specializes in advanced scar revision, burn treatment, and wound care using regenerative techniques. His minimally invasive approaches help achieve barely visible scars. He has treated complex cases including diabetic foot wounds that other doctors deemed untreatable.',
    quickReplies: ['Scar Treatment Info', 'Book Consultation', 'View Results'],
  },
  {
    patterns: ['cost', 'price', 'fee', 'charges', 'budget', 'affordable', 'expensive', 'cheap'],
    response: 'Treatment costs at Dr. Saha' + "'s practice are typically 30-70% lower than in the US or Europe, while maintaining world-class standards. Costs vary based on the procedure. For a detailed estimate, please schedule a consultation where we provide transparent pricing with no hidden costs.",
    quickReplies: ['Get Cost Estimate', 'Book Consultation', 'View Treatments'],
  },
  {
    patterns: ['location', 'address', 'hospital', 'apollo', 'kolkata', 'where', 'directions', 'map'],
    response: 'Dr. Saha operates at Apollo Hospital Kolkata, 58 Canal Circular Road, Kolkata 700054 (Near Salt Lake Stadium). Appointments available Mon-Sat, 10 AM - 6 PM. Sunday closed (by appointment only).',
    quickReplies: ['View on Map', 'Get Directions', 'Book Appointment'],
  },
  {
    patterns: ['timing', 'hours', 'open', 'closed', 'available', 'when'],
    response: 'Dr. Saha is available Mon-Sat, 10 AM - 6 PM at Apollo Hospital Kolkata. Sunday appointments are available by prior arrangement. Online consultations can be scheduled for your convenience.',
    quickReplies: ['Book Appointment', 'View Location', 'Call Now'],
  },
  {
    patterns: ['phone', 'call', 'telephone', 'mobile', 'contact number'],
    response: 'You can reach Dr. Saha' + "'s office at +91-987-463-3896. For international calls, please use +91-987-463-38-96. Email: dr.srinjoy@gmail.com",
    quickReplies: ['Call Now', 'Send Email', 'Book Online'],
  },
  {
    patterns: ['experience', 'years', 'qualified', 'training', 'education', 'credential', 'certified'],
    response: 'Dr. Srinjoy Saha has over 20 years of experience with 7,500+ successful treatments. He is Harvard-trained with credentials including MBBS, MS, MCh (Plastic Surgery), FACS, and FRCS (Glasgow). He is India' + "'s first Clinical Professor of Plastic Surgery at Apollo Hospital Educational Research Foundation.",
    quickReplies: ['View Full Bio', 'Credentials', 'Book Consultation'],
  },
  {
    patterns: ['regeneraprecision', 'regenerative', 'technique', 'method', 'procedure', 'innovative'],
    response: 'The RegeneraPrecision System is Dr. Saha' + "'s signature protocol combining regenerative medicine (PRP, PRF, tissue scaffolds), micro-incisions, precision tools, and natural symmetry mapping. This approach ensures faster recovery, minimal scarring, and longer-lasting natural results.",
    quickReplies: ['Learn More', 'View Process', 'Book Consultation'],
  },
  {
    patterns: ['recovery', 'healing', 'time', 'rest', 'post surgery', 'after'],
    response: 'Recovery times vary by procedure but are generally faster with RegeneraPrecision techniques. Most patients return to light activities within days. Full recovery details will be provided during your consultation based on your specific treatment plan.',
    quickReplies: ['View Recovery Info', 'Book Consultation', 'Treatment Details'],
  },
  {
    patterns: ['hello', 'hi', 'hey', 'help', 'start', 'information', 'info'],
    response: 'Hello! I' + "'m Dr. Saha" + "'s virtual assistant. I can help you with information about treatments, booking appointments, location details, costs, and credentials. What would you like to know more about?",
    quickReplies: ['Book Appointment', 'View Treatments', 'Contact Info'],
  },
  {
    patterns: ['safety', 'risk', 'complication', 'danger', 'safe', 'jci', 'accredited'],
    response: 'All surgeries are performed at JCI-accredited Apollo Hospitals with complication rates under 2% - significantly lower than global averages. Board-certified surgical teams, advanced facilities, and minimally invasive techniques ensure maximum safety.',
    quickReplies: ['View Safety Info', 'Book Consultation', 'View Hospital'],
  },
  {
    patterns: ['before', 'after', 'result', 'gallery', 'photo', 'picture', 'transformation'],
    response: 'Dr. Saha has extensive before and after galleries for all procedures including rhinoplasty, breast surgery, body contouring, and regeneration cases. These demonstrate the natural-looking results possible with RegeneraPrecision techniques.',
    quickReplies: ['View Results', 'Book Consultation', 'Treatment Options'],
  },
  {
    patterns: ['insurance', 'cover', 'payment', 'finance', 'emi', 'installment'],
    response: 'Dr. Saha' + "'s practice provides transparent pricing. We recommend checking with your insurance provider regarding coverage. For payment options, please inquire during your consultation. Costs are typically 30-70% lower than US/Europe.",
    quickReplies: ['Get Cost Estimate', 'Book Consultation', 'View Treatments'],
  },
  {
    patterns: ['international', 'overseas', 'foreign', 'abroad', 'usa', 'uk', 'europe', 'canada', 'global'],
    response: 'Dr. Saha welcomes international patients from USA, Canada, UK, Europe, Asia, and Africa. Virtual consultations are available, and travel assistance can be provided. Many international patients choose Dr. Saha for treatments not available elsewhere at a fraction of Western costs.',
    quickReplies: ['International Info', 'Book Virtual Consult', 'Contact Us'],
  },
];