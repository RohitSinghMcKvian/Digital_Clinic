import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, Phone, Mail, FileText, Check, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

interface BookingData {
  type: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  treatment: string;
  condition: string;
}

const treatmentOptions = [
  'Rhinoplasty (Nose Surgery)',
  'Cleft Rhinoplasty',
  'Facial Contouring',
  'Breast Surgery',
  'Body Contouring',
  'Reconstructive Surgery',
  'Hand Surgery',
  'Scar Treatment',
  'Non-Surgical (Botox, Fillers)',
  'Fingertip Regeneration',
  'General Consultation',
  'Second Opinion',
];

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({
    type: 'In-Person',
    name: '',
    phone: '',
    email: '',
    date: '',
    treatment: '',
    condition: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStep(1);
      setBookingData({
        type: 'In-Person',
        name: '',
        phone: '',
        email: '',
        date: '',
        treatment: '',
        condition: '',
      });
      setSubmitted(false);
    }, 300);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      handleClose();
    }, 3000);
  };

  const isStepValid = () => {
    switch (step) {
      case 1: return bookingData.type && bookingData.date && bookingData.treatment;
      case 2: return bookingData.name && bookingData.phone && bookingData.email;
      default: return true;
    }
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 md:left-8 w-14 h-14 rounded-ful bg-gradient-to-r from-cyan-500 to-blue-500 shadow-2xl shadow-cyan-500/40 flex items-center justify-center z-50"
        style={{ borderRadius: '9999px' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Calendar className="w-6 h-6 text-white" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && handleClose()}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden"
            >
              <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-6 text-white relative">
                <button onClick={handleClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20">
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Calendar className="w-6 h-6" />
                  Book Appointment
                </h2>
                <p className="text-white/80 text-sm mt-1">with Prof. Dr. Srinjoy Saha</p>
                
                <div className="flex items-center gap-2 mt-4">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex-1 h-2 rounded-full bg-white/20">
                      <motion.div
                        className="h-full bg-white rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: step >= s ? '100%' : '0%' }}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-white/60 mt-2">Step {step} of 3</p>
              </div>

              <div className="p-6 overflow-y-auto max-h-[60vh]">
                {submitted ? (
                  <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-8">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-green-600" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Appointment Requested!</h3>
                    <p className="text-gray-600">We will contact you shortly to confirm your appointment.</p>
                    <div className="mt-6 p-4 bg-gray-50 rounded-xl text-left">
                      <div className="text-sm space-y-2">
                        <p><span className="font-semibold">Type:</span> {bookingData.type}</p>
                        <p><span className="font-semibold">Date:</span> {bookingData.date}</p>
                        <p><span className="font-semibold">Treatment:</span> {bookingData.treatment}</p>
                        <p><span className="font-semibold">Phone:</span> {bookingData.phone}</p>
                      </div>
                    </div>
                  </motion.div>
                ) : step === 1 ? (
                  <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Consultation Type</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['In-Person', 'Online (Video Call)'].map((type) => (
                          <button
                            key={type}
                            onClick={() => setBookingData({ ...bookingData, type })}
                            className={`p-4 rounded-xl border-2 transition-all ${bookingData.type === type ? 'border-cyan-500 bg-cyan-50' : 'border-gray-200 hover:border-gray-300'}`}
                          >
                            <Clock className="w-5 h-5 mx-auto mb-2" />
                            <span className="text-sm font-medium">{type}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Preferred Date</label>
                      <input
                        type="date"
                        value={bookingData.date}
                        onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">Treatment Interest</label>
                      <select
                        value={bookingData.treatment}
                        onChange={(e) => setBookingData({ ...bookingData, treatment: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-500 focus:outline-none"
                      >
                        <option value="">Select treatment...</option>
                        {treatmentOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                ) : step === 2 ? (
                  <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          value={bookingData.name}
                          onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                          placeholder="Rahul Sharma"
                          className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          value={bookingData.phone}
                          onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="email"
                          value={bookingData.email}
                          onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                          placeholder="rahul@example.com"
                          className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Describe Your Condition (Optional)</label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <textarea
                          value={bookingData.condition}
                          onChange={(e) => setBookingData({ ...bookingData, condition: e.target.value })}
                          placeholder="Briefly describe your condition or concerns..."
                          rows={3}
                          className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-cyan-500 focus:outline-none resize-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Review Your Appointment</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Type:</span>
                          <span className="font-medium">{bookingData.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date:</span>
                          <span className="font-medium">{bookingData.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Treatment:</span>
                          <span className="font-medium">{bookingData.treatment}</span>
                        </div>
                        <div className="border-t pt-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Name:</span>
                            <span className="font-medium">{bookingData.name}</span>
                          </div>
                          <div className="flex justify-between mt-2">
                            <span className="text-gray-600">Phone:</span>
                            <span className="font-medium">{bookingData.phone}</span>
                          </div>
                          <div className="flex justify-between mt-2">
                            <span className="text-gray-600">Email:</span>
                            <span className="font-medium">{bookingData.email}</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-cyan-50 rounded-xl">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                          <div className="text-sm text-cyan-800">
                            <p className="font-semibold">Apollo Hospital Kolkata</p>
                            <p>58 Canal Circular Road, Kolkata 700054</p>
                            <p className="text-xs mt-1">Mon - Sat: 10 AM - 6 PM</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="p-6 border-t bg-gray-50 flex justify-between">
                {step > 1 ? (
                  <button onClick={() => setStep(step - 1)} className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900">
                    <ChevronLeft className="w-5 h-5" />
                    Back
                  </button>
                ) : <div />}

                {step < 3 ? (
                  <button
                    onClick={() => setStep(step + 1)}
                    disabled={!isStepValid()}
                    className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-medium disabled:opacity-50"
                  >
                    Next
                    <ChevronRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!isStepValid()}
                    className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl font-medium disabled:opacity-50"
                  >
                    <Check className="w-5 h-5" />
                    Confirm Booking
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}