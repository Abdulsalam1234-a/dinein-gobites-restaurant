import React from 'react';
import { Shield, Lock, FileText, CheckCircle, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PrivacyPage = () => {
  return (
    <div className="bg-[#F4F6F9] min-h-screen text-slate-800 pb-24">
      {/* Header */}
      <section className="bg-petrol-900 text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8 hero-curved-bottom relative overflow-hidden text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-petrol-950/70 border border-mustard/30 text-mustard text-xs font-bold uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" />
            <span>NDPA 2023 Compliance</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-black tracking-tight text-white leading-tight">
            Privacy Policy & Data Notice
          </h1>

          <p className="text-slate-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Your privacy is important to us. Learn how ROMEE Go-Bite Eatery protects and respects your personal data under Nigerian law.
          </p>

          <p className="text-[11px] text-slate-400">
            Effective Date: November 27, 2026 | Last Updated: November 2026
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200 shadow-card-soft text-left space-y-8 text-sm leading-relaxed text-slate-700">
          
          {/* Section 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-petrol-900 font-serif font-bold text-xl border-b border-slate-100 pb-2">
              <FileText className="w-5 h-5 text-mustard" />
              <h2>1. Introduction & Statutory Authority</h2>
            </div>
            <p>
              ROMEE Go-Bite Eatery ("we", "our", or "the Eatery"), operating in Adebayo, Ado-Ekiti, Ekiti State, Nigeria, is dedicated to safeguarding the personal data of our dining patrons, website visitors, and online order customers. This Privacy Policy is formulated in strict adherence to the <strong>Nigeria Data Protection Act (NDPA 2023)</strong> and applicable consumer protection statutes.
            </p>
          </div>

          {/* Section 2 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-petrol-900 font-serif font-bold text-xl border-b border-slate-100 pb-2">
              <Lock className="w-5 h-5 text-mustard" />
              <h2>2. Information We Collect</h2>
            </div>
            <p>
              When you interact with our website (https://www.romeeeatery.com.ng), make table reservations, compile cart items, or contact us, we may collect the following data:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li><strong>Contact Identification:</strong> Full name, phone number, and optional email address.</li>
              <li><strong>Order & Dining Data:</strong> Selected dishes, meal customization notes, table seating numbers, and takeaway delivery/pickup addresses.</li>
              <li><strong>Authentication Data:</strong> When signing in with Google or email OTP, account identifiers provided by identity providers.</li>
              <li><strong>Technical Metadata:</strong> Browser type, device viewport, and local session preferences.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-petrol-900 font-serif font-bold text-xl border-b border-slate-100 pb-2">
              <CheckCircle className="w-5 h-5 text-mustard" />
              <h2>3. Purpose of Processing & Legal Basis</h2>
            </div>
            <p>
              We process personal information exclusively for lawful business purposes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li><strong>Order Fulfillment:</strong> Formatting your meal selection into a pre-filled WhatsApp message for kitchen preparation and dispatch.</li>
              <li><strong>Table Reservations:</strong> Confirming reserved dining spaces in our Adebayo Swallow Lounge.</li>
              <li><strong>Customer Concierge:</strong> Addressing customer feedback, delivery queries, and catering inquiries.</li>
            </ul>
            <p className="text-xs text-slate-500 italic mt-2">
              Legal Basis: Performance of service contracts requested by the patron, and legitimate operational interests under NDPA 2023 Section 25.
            </p>
          </div>

          {/* Section 4 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-petrol-900 font-serif font-bold text-xl border-b border-slate-100 pb-2">
              <Shield className="w-5 h-5 text-mustard" />
              <h2>4. Data Storage, Security & No-Sale Guarantee</h2>
            </div>
            <p>
              Your data security is of paramount importance:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li><strong>Local Storage Encryption:</strong> Client cart data and user session tokens are maintained within secure browser storage.</li>
              <li><strong>Restricted Cloud Access:</strong> Backend database records in Google Cloud Firestore are protected by granular access security rules.</li>
              <li><strong>No Data Brokering:</strong> We never sell, rent, monetize, or trade your personal contact details or order records to third-party marketing brokers.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-petrol-900 font-serif font-bold text-xl border-b border-slate-100 pb-2">
              <FileText className="w-5 h-5 text-mustard" />
              <h2>5. Your Rights as a Data Subject</h2>
            </div>
            <p>
              Under the Nigeria Data Protection Act 2023, you are entitled to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
              <li>Request access to all personal data held concerning you.</li>
              <li>Request correction of inaccurate or incomplete contact details.</li>
              <li>Request complete erasure (deletion) of your customer account and historical orders.</li>
              <li>Withdraw consent for optional communications at any time.</li>
            </ul>
          </div>

          {/* Section 6 */}
          <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h3 className="font-serif font-bold text-base text-slate-900">
              6. Contact Data Controller
            </h3>
            <p className="text-xs text-slate-600">
              For any privacy inquiries, data access requests, or deletion notices, please contact our designated Data Protection Liaison:
            </p>
            <div className="space-y-1 text-xs text-slate-700 font-medium pt-2">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-mustard shrink-0" />
                <span>ROMEE Go-Bite Eatery, Adebayo Area, Along Iworoko Road, Ado-Ekiti, Ekiti State, Nigeria</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-mustard shrink-0" />
                <span>Email: salamiabdullahi247@gmail.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-mustard shrink-0" />
                <span>Phone / WhatsApp: 07068371295</span>
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <Link to="/" className="text-petrol-900 font-bold hover:underline">
              Return to Home
            </Link>
            <Link to="/contact-us" className="text-mustard font-bold hover:underline">
              Contact Concierge
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
};
