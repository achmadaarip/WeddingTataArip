import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function RSVP() {
  const [fullName, setFullName] = useState('');
  const [attendance, setAttendance] = useState('');
  const [guests, setGuests] = useState('1');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('Please connect a Google Sheets endpoint.');
  const [statusColor, setStatusColor] = useState('text-ink/60');

  const SHEET_ENDPOINT = ""; 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMsg('Submitting your reply...');
    setStatusColor('text-gold');

    const data = {
      timestamp: new Date().toISOString(),
      name: fullName,
      attendance: attendance,
      guests: guests,
    };

    if (!SHEET_ENDPOINT) {
      setTimeout(() => {
        setIsSubmitting(false);
        setStatusMsg('RSVP captured locally (Google Sheets endpoint not connected).');
        setStatusColor('text-plum font-semibold');
        setFullName('');
        setAttendance('');
        setGuests('1');
      }, 1000);
      return;
    }

    try {
      await fetch(SHEET_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      setIsSubmitting(false);
      setStatusMsg('Thank you — your RSVP has been received.');
      setStatusColor('text-gold font-semibold');
      setFullName('');
      setAttendance('');
      setGuests('1');
    } catch (err) {
      setIsSubmitting(false);
      setStatusMsg('Something went wrong. Please try again.');
      setStatusColor('text-plum font-semibold');
    }
  };

  return (
    <section
      id="rsvp"
      className="relative py-28 px-6 bg-cream flex flex-col items-center justify-center overflow-hidden"
    >
      <motion.div
        className="w-full max-w-lg mx-auto z-10 flex flex-col items-center"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        {/* Header */}
        <div className="text-center mb-12 select-none">
          <span className="font-display text-[0.68rem] tracking-[0.4em] uppercase text-gold block mb-2 font-semibold">
            KINDLY REPLY
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-light text-ink tracking-wide">
            RSVP
          </h2>
        </div>

        {/* Form Container Card - Clean minimalist flat design */}
        <div className="w-full bg-bone p-8 md:p-10 rounded-sm shadow-sm">
          <form className="rsvp-form space-y-6" id="rsvpForm" onSubmit={handleSubmit}>
            
            {/* Full Name field */}
            <div className="field flex flex-col">
              <label htmlFor="fullName" className="font-display text-[0.62rem] tracking-[0.25em] uppercase text-gold mb-2 font-bold">
                FULL NAME
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Your name"
                className="w-full py-2 px-1 bg-transparent border-b border-gold/40 font-serif text-[1rem] text-ink placeholder-ink/30 transition-colors focus:outline-none"
              />
            </div>

            {/* Attendance selection */}
            <div className="field flex flex-col">
              <label className="font-display text-[0.62rem] tracking-[0.25em] uppercase text-gold mb-3 font-bold">
                ATTENDANCE
              </label>
              <div className="flex gap-8">
                
                {/* Attending Option */}
                <label className="flex items-center gap-2.5 cursor-pointer select-none font-serif text-[0.95rem] text-ink group">
                  <div className="relative">
                    <input
                      type="radio"
                      name="attendance"
                      value="Attending"
                      checked={attendance === 'Attending'}
                      onChange={() => setAttendance('Attending')}
                      required
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border border-gold/60 flex items-center justify-center transition-all ${
                      attendance === 'Attending' ? 'border-plum bg-plum/5' : 'bg-transparent'
                    }`}>
                      {attendance === 'Attending' && (
                        <div className="w-2 h-2 rounded-full bg-plum" />
                      )}
                    </div>
                  </div>
                  <span>Attending</span>
                </label>

                {/* Unable to Attend Option */}
                <label className="flex items-center gap-2.5 cursor-pointer select-none font-serif text-[0.95rem] text-ink group">
                  <div className="relative">
                    <input
                      type="radio"
                      name="attendance"
                      value="Unable to Attend"
                      checked={attendance === 'Unable to Attend'}
                      onChange={() => setAttendance('Unable to Attend')}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded-full border border-gold/60 flex items-center justify-center transition-all ${
                      attendance === 'Unable to Attend' ? 'border-plum bg-plum/5' : 'bg-transparent'
                    }`}>
                      {attendance === 'Unable to Attend' && (
                        <div className="w-2 h-2 rounded-full bg-plum" />
                      )}
                    </div>
                  </div>
                  <span>Unable to Attend</span>
                </label>

              </div>
            </div>

            {/* Number of Guests option */}
            <div className="field flex flex-col">
              <label htmlFor="guests" className="font-display text-[0.62rem] tracking-[0.25em] uppercase text-gold mb-2 font-bold">
                NUMBER OF GUESTS
              </label>
              <div className="relative">
                <select
                  id="guests"
                  name="guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full py-2 px-1 bg-transparent border-b border-gold/40 font-serif text-[1rem] text-ink cursor-pointer focus:outline-none appearance-none"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gold text-[0.6rem]">
                  ▼
                </div>
              </div>
            </div>

            {/* Submit button - Flat solid color Block */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 py-3.5 bg-plum hover:bg-plum/90 text-cream font-display text-[0.72rem] tracking-[0.25em] uppercase transition-all duration-300 rounded-sm disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer font-semibold"
            >
              <Send className="w-3 h-3" />
              <span>SUBMIT REPLY</span>
            </button>

            {/* Response Notes */}
            <div
              id="rsvpNote"
              className={`text-center text-xs pt-4 border-t border-gold/15 mt-4 transition-colors duration-300 flex items-center justify-center gap-2 ${statusColor}`}
            >
              {statusMsg.includes('received') ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
              ) : statusMsg.includes('captured') ? (
                <AlertCircle className="w-3.5 h-3.5 text-plum shrink-0" />
              ) : null}
              <span>{statusMsg}</span>
            </div>

          </form>
        </div>
      </motion.div>
    </section>
  );
}
