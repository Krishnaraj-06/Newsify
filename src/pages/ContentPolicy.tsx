import Layout from '../components/Layout/Layout';

export default function ContentPolicy() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="font-serif text-4xl font-bold mb-4">Content Policy</h1>
          <p className="text-sm text-gray-500">Last updated: September 27, 2026</p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Our Approach to Content</h2>
            <p className="text-gray-300 leading-relaxed">
              Newsify is designed to help users critically evaluate news content from diverse sources. 
              We do not curate content based on political viewpoint or editorial stance. Our platform 
              provides analysis tools for understanding claims, evidence, and source credibility.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Content Sources</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We analyze news content from a wide range of sources, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Established news organizations with documented editorial standards</li>
              <li>Wire services and news agencies</li>
              <li>Specialized industry publications</li>
              <li>International news outlets</li>
            </ul>
            <p className="text-gray-300 leading-relaxed mt-4">
              We evaluate sources based on transparency, editorial process, correction policies, and 
              historical accuracy rather than political orientation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Analysis Methodology</h2>
            <p className="text-gray-300 leading-relaxed">
              Our AI analysis tools are designed to identify factual claims, supporting evidence, 
              and areas of uncertainty. We distinguish between facts, opinions, predictions, and 
              analysis. We do not label content as simply "true" or "false" but instead provide 
              context and evidence for user evaluation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Political Neutrality</h2>
            <p className="text-gray-300 leading-relaxed">
              Newsify does not promote political candidates, parties, or ideologies. Our analysis 
              focuses on documented facts, source credibility, and evidence quality. We present 
              multiple perspectives when available and highlight uncertainty rather than making 
              definitive political judgments.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Credibility Assessment</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              When evaluating source credibility, we consider:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Transparency about ownership, funding, and editorial process</li>
              <li>Track record of corrections and accountability</li>
              <li>Editorial standards and fact-checking practices</li>
              <li>Professional credentials of reporting staff</li>
              <li>History of accuracy on verifiable claims</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Limitations</h2>
            <p className="text-gray-300 leading-relaxed">
              AI analysis has limitations. Our tools may not capture context that human experts would 
              recognize, may miss subtle implications, and cannot verify all factual claims independently. 
              Users should treat our analysis as one input in their evaluation process, not a definitive 
              judgment.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Content Not Analyzed</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We do not provide analysis for:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Content primarily designed to harass or intimidate individuals</li>
              <li>Material that violates intellectual property rights</li>
              <li>Content that is illegal under applicable laws</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">User Responsibility</h2>
            <p className="text-gray-300 leading-relaxed">
              Users are responsible for their own evaluation of news content and should not rely 
              solely on AI analysis for important decisions. We encourage consulting multiple sources, 
              examining original materials, and seeking expert opinion when appropriate.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Feedback and Corrections</h2>
            <p className="text-gray-300 leading-relaxed">
              We welcome feedback on our analysis accuracy and approach. If you identify errors or 
              concerns with our content analysis, please contact us through our support channels.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
