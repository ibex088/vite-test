import './App.css'
import '@calcom/atoms/globals.min.css'
import { CalProvider } from '@calcom/atoms'

function App() {
  return (
    <CalProvider clientId="test-client-id" options={{ apiUrl: "https://api.cal.com/v2" }}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Cal.com Atoms Test Page
            </h1>
            <p className="text-xl text-gray-600">
              Testing @calcom/atoms components
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              Available Components
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-lg text-blue-900 mb-2">CalProvider</h3>
                <p className="text-sm text-gray-700">Main provider component for Cal.com atoms</p>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <h3 className="font-semibold text-lg text-green-900 mb-2">Booker</h3>
                <p className="text-sm text-gray-700">Booking interface component</p>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <h3 className="font-semibold text-lg text-purple-900 mb-2">AvailabilitySettings</h3>
                <p className="text-sm text-gray-700">Manage availability settings</p>
              </div>
              
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <h3 className="font-semibold text-lg text-orange-900 mb-2">EventTypeSettings</h3>
                <p className="text-sm text-gray-700">Configure event types</p>
              </div>
              
              <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
                <h3 className="font-semibold text-lg text-pink-900 mb-2">CalendarSettings</h3>
                <p className="text-sm text-gray-700">Calendar integration settings</p>
              </div>
              
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <h3 className="font-semibold text-lg text-yellow-900 mb-2">Connect</h3>
                <p className="text-sm text-gray-700">Connect external services</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              Getting Started
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Install the package</h4>
                  <code className="text-sm bg-gray-100 px-2 py-1 rounded mt-1 inline-block">
                    npm install @calcom/atoms
                  </code>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Import the CSS</h4>
                  <code className="text-sm bg-gray-100 px-2 py-1 rounded mt-1 inline-block">
                    import '@calcom/atoms/globals.min.css'
                  </code>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Wrap your app with CalProvider</h4>
                  <code className="text-sm bg-gray-100 px-2 py-1 rounded mt-1 inline-block">
                    {'<CalProvider>...</CalProvider>'}
                  </code>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a 
              href="https://cal.com/docs/platform/atoms/cal-provider" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              View Documentation
            </a>
          </div>
        </div>
      </div>
    </div>
    </CalProvider>
  )
}

export default App
