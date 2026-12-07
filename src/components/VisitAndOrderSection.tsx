import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakersData';

export function VisitAndOrderSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Custom Celebration Cake');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setError('');
    const code = `TBF-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  return (
    <section id="visit" className="py-20 sm:py-28 bg-[#FFFDF7] text-[#1B254B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Cafe Photo & Jhansi Location Info */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-3xl overflow-hidden bg-[#FFD372]/35 border border-[#1B254B]/10">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#2B3D73]">
              <img
                src="./src/assets/images/bakery_cafe_interior_1796673694679.jpg"
                alt="Warm interior of The Bakers Factory bakery and cafe with pastry display counter"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-sm font-bold text-[#D84329]">
                  Visit Our Jhansi Bakery & Kitchen
                </p>
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1B254B]">
                  Drop by Station Road, Civil Lines.
                </h2>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#1B254B]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D84329] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {BUSINESS_INFO.address} ({BUSINESS_INFO.landmark})
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#2B3D73] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.hours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#2B3D73] shrink-0" aria-hidden="true" />
                  <a
                    href="tel:+917081036036"
                    className="font-bold text-[#2B3D73] hover:text-[#D84329] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Custom Cake & Table Inquiry Form */}
          <div className="lg:col-span-6 rounded-3xl bg-[#88C1F8]/30 border border-[#1B254B]/10 p-6 sm:p-10 flex flex-col justify-center">
            {submittedRef ? (
              <div className="space-y-4 py-6">
                <CheckCircle2 className="w-12 h-12 text-[#2B3D73]" aria-hidden="true" />
                <h3 className="font-display text-3xl font-extrabold text-[#1B254B]">
                  Request Received — {submittedRef}
                </h3>
                <p className="text-base text-[#1B254B]/85 leading-relaxed">
                  Thank you, <span className="font-bold">{name}</span>. Our Civil Lines counter team will call you shortly on{' '}
                  <span className="font-bold tabular-nums">{phone}</span> to confirm your{' '}
                  {interest.toLowerCase()} details.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setName('');
                    setPhone('');
                    setNotes('');
                  }}
                  className="px-5 py-3 rounded-xl bg-[#2B3D73] text-[#FFFDF7] text-sm font-semibold hover:bg-[#1B254B] transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="space-y-2">
                  <p className="text-sm font-bold text-[#2B3D73]">
                    Pre-Order & Party Bookings
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1B254B]">
                    Reserve a custom cake or family table.
                  </h3>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-sm font-semibold text-[#D84329] bg-[#FFFDF7] px-4 py-2.5 rounded-xl border border-[#D84329]/30"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-bold text-[#1B254B]">Your Name</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFDF7] border border-[#1B254B]/15 text-sm text-[#1B254B] focus:outline-2 focus:outline-[#2B3D73]"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-bold text-[#1B254B]">Phone Number</span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFDF7] border border-[#1B254B]/15 text-sm text-[#1B254B] tabular-nums focus:outline-2 focus:outline-[#2B3D73]"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-[#1B254B]">What are you planning?</span>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDF7] border border-[#1B254B]/15 text-sm text-[#1B254B] focus:outline-2 focus:outline-[#2B3D73]"
                  >
                    <option>Custom Celebration Cake</option>
                    <option>North Indian Family Dinner Table</option>
                    <option>Candy & Cookie Gift Hampers</option>
                    <option>Birthday Party Drinks & Snacks</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-[#1B254B]">
                    Flavor, Weight, or Timing Notes
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., 1 kg Eggless Belgian Truffle cake for Friday 7 PM pickup..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDF7] border border-[#1B254B]/15 text-sm text-[#1B254B] focus:outline-2 focus:outline-[#2B3D73]"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#2B3D73] text-[#FFFDF7] text-sm sm:text-base font-semibold hover:bg-[#1B254B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B3D73]"
                >
                  Request Confirmation Call
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
