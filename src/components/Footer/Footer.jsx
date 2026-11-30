import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12 px-6 mt-20">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Logo Institucional */}
        <div className="flex items-center gap-3 mb-6 font-mono text-2xl md:text-3xl font-bold uppercase tracking-[0.2em]">
          Balls N'Brains
          <span className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-orange-500" />
        </div>

        {/* Links + empresa */}
        <nav className="text-[15px] text-gray-400 mb-2">
          <a href="#" className="hover:underline">
            Terms of Service
          </a>{' '}
          |{' '}
          <a href="#" className="hover:underline">
            Privacy Policy
          </a>
        </nav>
        <p className="text-[14px] text-gray-500 mb-12">BNB Health Inc. 2026</p>

        {/* Disclosure Médico e Avisos Legais */}
        <div className="w-full text-[12px] leading-[1.6] space-y-6 opacity-80 text-left border-t border-gray-900 pt-10 pb-20">
          <p>
            <span className="font-bold">MEDICAL & HEALTH DISCLOSURE:</span> The
            information and other content provided in this page, or in any
            linked materials, are not intended and should not be construed as
            medical advice, nor is the information a substitute for professional
            medical expertise or treatment.
          </p>
          <p>
            If you or any other person has a medical concern, you should consult
            with your health care provider or seek other professional medical
            treatment. Never disregard professional medical advice or delay in
            seeking it because of something that have read on this page or in
            any linked materials. If you think you may have a medical emergency,
            call your doctor or emergency services immediately. These statements
            have not been evaluated by the Food and Drug Administration. This
            product is not intended to diagnose, treat, cure or prevent any
            disease, including sleep apnea.
          </p>
          <p className="italic">
            *The reviews and comments on this page are real customer reviews
            sent via email and social media comments by real customers, all
            individuals are unique, results may vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
