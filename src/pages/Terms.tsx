import Layout from '../components/Layout/Layout';

export default function Terms() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="font-serif text-4xl font-bold mb-4">Terms of Use</h1>
          <p className="text-sm text-gray-500">Last updated: September 27, 2026</p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Acceptance of Terms</h2>
            <p className="text-gray-300 leading-relaxed">
              By accessing and using Newsify, you accept and agree to be bound by these Terms of Use. 
              If you do not agree to these terms, please do not use our platform.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Service Description</h2>
            <p className="text-gray-300 leading-relaxed">
              Newsify is an AI-powered news intelligence platform that provides analysis tools for 
              understanding news content. Our service includes article summaries, claim analysis, 
              source evaluation, and related coverage discovery.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">User Responsibilities</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              When using Newsify, you agree to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Use the platform for lawful purposes only</li>
              <li>Understand that AI analysis is a research tool, not an authoritative source</li>
              <li>Verify important information with original sources</li>
              <li>Not attempt to manipulate or abuse our analysis systems</li>
              <li>Respect intellectual property rights of original content creators</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Content and Analysis</h2>
            <p className="text-gray-300 leading-relaxed">
              Our AI-generated analyses are provided for informational and research purposes. While we 
              strive for accuracy, we do not guarantee that our analyses are complete, accurate, or 
              up-to-date. Users should verify critical information independently.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Intellectual Property</h2>
            <p className="text-gray-300 leading-relaxed">
              Newsify's platform, including its design, functionality, and AI models, is protected by 
              intellectual property rights. News content accessed through our platform remains the 
              property of the original publishers and sources.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Limitation of Liability</h2>
            <p className="text-gray-300 leading-relaxed">
              Newsify provides its service "as is" without warranties of any kind. We are not liable 
              for decisions made based on our AI analyses or for any indirect, consequential, or 
              incidental damages arising from your use of the platform.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Changes to Service</h2>
            <p className="text-gray-300 leading-relaxed">
              We reserve the right to modify, suspend, or discontinue any aspect of Newsify at any 
              time without notice. We may also update these Terms of Use, and continued use of the 
              platform constitutes acceptance of modified terms.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Termination</h2>
            <p className="text-gray-300 leading-relaxed">
              We may terminate or suspend your access to Newsify if you violate these terms or engage 
              in conduct that we determine is harmful to our platform or other users.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Governing Law</h2>
            <p className="text-gray-300 leading-relaxed">
              These Terms of Use are governed by applicable laws. Any disputes arising from these 
              terms or your use of Newsify shall be resolved through appropriate legal channels.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Contact</h2>
            <p className="text-gray-300 leading-relaxed">
              For questions about these Terms of Use, please contact us through our support channels.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
