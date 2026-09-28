import Layout from '../components/Layout/Layout';

export default function AIPolicy() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="font-serif text-4xl font-bold mb-4">AI Use Policy</h1>
          <p className="text-sm text-gray-500">Last updated: September 27, 2026</p>
        </div>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Our Approach to AI</h2>
            <p className="text-gray-300 leading-relaxed">
              Newsify uses artificial intelligence as a tool to assist users in understanding and 
              evaluating news content. We view AI as an assistant in the research process, not as 
              an authoritative source or replacement for human judgment.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">How We Use AI</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Our platform uses AI for:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Generating article summaries</li>
              <li>Identifying key claims within news stories</li>
              <li>Extracting entities and topics</li>
              <li>Analyzing sentiment and tone</li>
              <li>Finding related coverage from multiple sources</li>
              <li>Providing contextual information about news events</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">What AI Cannot Do</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Our AI systems cannot:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Independently verify all factual claims</li>
              <li>Replace expert domain knowledge in specialized fields</li>
              <li>Understand all cultural, historical, or contextual nuances</li>
              <li>Make definitive judgments about truth or falsehood in complex situations</li>
              <li>Predict future events with certainty</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Transparency About Analysis</h2>
            <p className="text-gray-300 leading-relaxed">
              We clearly label AI-generated content and distinguish it from original reporting. 
              Our analysis includes confidence levels and uncertainty indicators to help users 
              understand the limitations of AI-generated insights.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Distinguishing Types of Information</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Our analysis explicitly categorizes information as:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li><strong>Facts:</strong> Verifiable claims with documented evidence</li>
              <li><strong>Opinions:</strong> Subjective judgments or interpretations</li>
              <li><strong>Predictions:</strong> Statements about possible future events</li>
              <li><strong>Analysis:</strong> Interpretation and contextualization of information</li>
              <li><strong>Uncertainty:</strong> Acknowledged gaps or ambiguities in available information</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Bias and Fairness</h2>
            <p className="text-gray-300 leading-relaxed">
              AI systems can reflect biases present in training data or design choices. We work to 
              identify and mitigate these biases, but users should be aware that perfect neutrality 
              is not achievable. We encourage users to examine multiple perspectives and question 
              AI-generated analysis.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Continuous Improvement</h2>
            <p className="text-gray-300 leading-relaxed">
              We continuously evaluate and improve our AI models based on accuracy assessments, 
              user feedback, and advances in natural language processing. Our systems may produce 
              different results over time as models improve.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Human Oversight</h2>
            <p className="text-gray-300 leading-relaxed">
              While our analysis is AI-generated, we maintain human oversight of our systems, 
              regularly audit outputs for quality and accuracy, and update our models based on 
              identified issues.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">User Guidance</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              We recommend that users:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              <li>Treat AI analysis as one tool among many in evaluating news</li>
              <li>Verify important claims with original sources</li>
              <li>Consult subject matter experts for specialized topics</li>
              <li>Consider multiple perspectives beyond our analysis</li>
              <li>Exercise critical thinking about both source content and our analysis</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Limitations and Disclaimers</h2>
            <p className="text-gray-300 leading-relaxed">
              AI-generated analysis should not be used as the sole basis for important decisions 
              related to health, finance, legal matters, or other consequential areas. Users should 
              seek appropriate professional advice for such matters.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Reporting Issues</h2>
            <p className="text-gray-300 leading-relaxed">
              If you identify factual errors, biased outputs, or other concerns with our AI analysis, 
              please report them through our support channels. We use this feedback to improve our 
              systems.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
