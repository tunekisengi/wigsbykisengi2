'use client';

import { motion } from 'framer-motion';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream pt-24">
      <div className="container-wide max-w-3xl mb-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="heading-primary mb-4">Terms of Service</h1>
          <p className="text-gray-600">Last updated: February 2026</p>
        </motion.div>

        <motion.div
          className="bg-white rounded-lg p-8 shadow-lg space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <section>
            <h2 className="heading-secondary mb-4">Agreement to Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing and using this website, you accept and agree to be bound by the terms and provision of this
              agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Use License</h2>
            <p className="text-gray-700 mb-3">
              Permission is granted to temporarily download one copy of the materials (information or software) on Crown
              & Mane's website for personal, non-commercial transitory viewing only. This is the grant of a license, not
              a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Modifying or copying the materials</li>
              <li>Using the materials for any commercial purpose or for any public display</li>
              <li>Attempting to decompile or reverse engineer any software contained on the website</li>
              <li>Removing any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Disclaimer</h2>
            <p className="text-gray-700 leading-relaxed">
              The materials on WigsbyKisengi's website are provided on an 'as is' basis. WigsbyKisengi makes no warranties,
              expressed or implied, and hereby disclaims and negates all other warranties including, without limitation,
              implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement
              of intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Limitations</h2>
            <p className="text-gray-700 leading-relaxed">
              In no event shall WigsbyKisengi or its suppliers be liable for any damages (including, without limitation,
              damages for loss of data or profit, or due to business interruption) arising out of the use or inability
              to use the materials on WigsbyKisengi's website.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Accuracy of Materials</h2>
            <p className="text-gray-700 leading-relaxed">
              The materials appearing on WigsbyKisengi's website could include technical, typographical, or photographic
              errors. WigsbyKisengi does not warrant that any of the materials on its website are accurate, complete, or
              current.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Links</h2>
            <p className="text-gray-700 leading-relaxed">
              WigsbyKisengi has not reviewed all of the sites linked to its website and is not responsible for the
              contents of any such linked site. The inclusion of any link does not imply endorsement by WigsbyKisengi of
              the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Modifications</h2>
            <p className="text-gray-700 leading-relaxed">
              WigsbyKisengi may revise these terms of service for its website at any time without notice. By using this
              website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2 className="heading-secondary mb-4">Governing Law</h2>
            <p className="text-gray-700 leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction
              in which WigsbyKisengi operates, and you irrevocably submit to the exclusive jurisdiction of the courts in
              that location.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
