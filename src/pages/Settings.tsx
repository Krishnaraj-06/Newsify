import Layout from '../components/Layout/Layout';

export default function Settings() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="font-serif text-4xl font-bold mb-4">Settings</h1>
          <p className="text-gray-400 text-lg">
            Manage your preferences and account settings
          </p>
        </div>

        <div className="space-y-8">
          {/* Analysis Preferences */}
          <section className="border border-newsify-border bg-newsify-dark p-6">
            <h2 className="font-serif text-2xl font-bold mb-6">Analysis Preferences</h2>
            
            <div className="space-y-6">
              <div>
                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium mb-1">Show Uncertainty Information</p>
                    <p className="text-sm text-gray-400">Display limitations and unknowns in analyses</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
              </div>

              <div className="border-t border-newsify-border pt-6">
                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium mb-1">Show Related Coverage</p>
                    <p className="text-sm text-gray-400">Include articles from multiple perspectives</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
              </div>

              <div className="border-t border-newsify-border pt-6">
                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium mb-1">Detailed Evidence Display</p>
                    <p className="text-sm text-gray-400">Show supporting and contradicting evidence for claims</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
              </div>
            </div>
          </section>

          {/* Display Preferences */}
          <section className="border border-newsify-border bg-newsify-dark p-6">
            <h2 className="font-serif text-2xl font-bold mb-6">Display Preferences</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block mb-2 font-medium">Default Category Filter</label>
                <select className="w-full px-4 py-2 bg-newsify-black border border-newsify-border text-white">
                  <option>All Categories</option>
                  <option>Politics</option>
                  <option>Technology</option>
                  <option>Business</option>
                  <option>Science</option>
                  <option>Health</option>
                  <option>Environment</option>
                </select>
              </div>

              <div className="border-t border-newsify-border pt-6">
                <label className="block mb-2 font-medium">Articles Per Page</label>
                <select className="w-full px-4 py-2 bg-newsify-black border border-newsify-border text-white">
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>
              </div>
            </div>
          </section>

          {/* Privacy & Data */}
          <section className="border border-newsify-border bg-newsify-dark p-6">
            <h2 className="font-serif text-2xl font-bold mb-6">Privacy & Data</h2>
            
            <div className="space-y-6">
              <div>
                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium mb-1">Save Analysis History</p>
                    <p className="text-sm text-gray-400">Keep a record of articles you've analyzed</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5" />
                </label>
              </div>

              <div className="border-t border-newsify-border pt-6">
                <button className="text-red-400 hover:text-red-300 transition-colors font-medium">
                  Clear All History
                </button>
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex justify-end space-x-4">
            <button className="px-6 py-3 border border-newsify-border hover:border-newsify-violet transition-colors text-white font-medium">
              Cancel
            </button>
            <button className="px-6 py-3 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white font-medium">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
