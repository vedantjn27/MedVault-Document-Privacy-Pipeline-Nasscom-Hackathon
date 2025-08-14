import React, { useState } from 'react';
import { 
  Zap, 
  CheckCircle, 
  AlertTriangle, 
  Settings, 
  Plus,
  Database,
  Cloud,
  Activity,
  Wifi,
  WifiOff,
  RefreshCw,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

const Integrations = () => {
  const [activeTab, setActiveTab] = useState('active');
  const [showAddIntegration, setShowAddIntegration] = useState(false);

  const activeIntegrations = [
    {
      id: 1,
      name: 'Epic EMR',
      type: 'Electronic Medical Records',
      status: 'connected',
      lastSync: '2 minutes ago',
      documentsProcessed: 15847,
      apiVersion: 'v4.2',
      endpoint: 'https://epic.hospital.com/api',
      icon: Database
    },
    {
      id: 2,
      name: 'Cerner PowerChart',
      type: 'Electronic Medical Records',
      status: 'connected',
      lastSync: '5 minutes ago',
      documentsProcessed: 12433,
      apiVersion: 'v3.1',
      endpoint: 'https://cerner.hospital.com/api',
      icon: Database
    },
    {
      id: 3,
      name: 'PACS System',
      type: 'Picture Archiving',
      status: 'connected',
      lastSync: '1 hour ago',
      documentsProcessed: 3421,
      apiVersion: 'v2.8',
      endpoint: 'https://pacs.hospital.com/dicom',
      icon: Cloud
    },
    {
      id: 4,
      name: 'Lab Information System',
      type: 'Laboratory Management',
      status: 'warning',
      lastSync: '3 hours ago',
      documentsProcessed: 8765,
      apiVersion: 'v1.9',
      endpoint: 'https://lis.hospital.com/api',
      icon: Activity
    }
  ];

  const availableIntegrations = [
    {
      id: 1,
      name: 'Allscripts',
      type: 'Electronic Medical Records',
      description: 'Integrate with Allscripts EMR system for seamless document processing',
      category: 'EMR',
      icon: Database
    },
    {
      id: 2,
      name: 'Meditech',
      type: 'Hospital Information System',
      description: 'Connect with Meditech HIS for comprehensive healthcare data management',
      category: 'HIS',
      icon: Database
    },
    {
      id: 3,
      name: 'Salesforce Health Cloud',
      type: 'Customer Relationship Management',
      description: 'Integrate with Salesforce Health Cloud for patient relationship management',
      category: 'CRM',
      icon: Cloud
    },
    {
      id: 4,
      name: 'HL7 FHIR Gateway',
      type: 'Healthcare Interoperability',
      description: 'Connect with HL7 FHIR compliant systems for standardized data exchange',
      category: 'API',
      icon: Zap
    }
  ];

  const integrationStats = {
    total: activeIntegrations.length,
    connected: activeIntegrations.filter(i => i.status === 'connected').length,
    warning: activeIntegrations.filter(i => i.status === 'warning').length,
    offline: activeIntegrations.filter(i => i.status === 'offline').length,
    totalDocuments: activeIntegrations.reduce((sum, i) => sum + i.documentsProcessed, 0)
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <Wifi className="h-4 w-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case 'offline':
        return <WifiOff className="h-4 w-4 text-red-600" />;
      default:
        return <WifiOff className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'green';
      case 'warning':
        return 'yellow';
      case 'offline':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Integrations</h1>
          <p className="text-gray-600 mt-1">Manage connections with EMR systems, PACS, and other healthcare platforms</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowAddIntegration(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Integration</span>
          </button>
        </div>
      </div>

      {/* Integration Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Integrations</p>
              <p className="text-2xl font-bold text-gray-900">{integrationStats.total}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <Zap className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Connected</p>
              <p className="text-2xl font-bold text-green-600">{integrationStats.connected}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Warnings</p>
              <p className="text-2xl font-bold text-yellow-600">{integrationStats.warning}</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-full">
              <AlertTriangle className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Documents Processed</p>
              <p className="text-2xl font-bold text-blue-600">{integrationStats.totalDocuments.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <Database className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6 py-4">
            {[
              { id: 'active', name: 'Active Integrations' },
              { id: 'available', name: 'Available Integrations' },
              { id: 'settings', name: 'Integration Settings' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Active Integrations Tab */}
          {activeTab === 'active' && (
            <div className="space-y-4">
              {activeIntegrations.map((integration) => (
                <div key={integration.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg bg-${getStatusColor(integration.status)}-50`}>
                        <integration.icon className={`h-6 w-6 text-${getStatusColor(integration.status)}-600`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{integration.name}</h3>
                        <p className="text-gray-600">{integration.type}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className={`flex items-center space-x-2 px-3 py-1 rounded-full bg-${getStatusColor(integration.status)}-100`}>
                        {getStatusIcon(integration.status)}
                        <span className={`text-sm font-medium text-${getStatusColor(integration.status)}-800 capitalize`}>
                          {integration.status}
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                          <Settings className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-700 p-2 rounded-lg hover:bg-green-50 transition-colors">
                          <RefreshCw className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-gray-900">Last Sync</p>
                      <p className="text-lg font-bold text-gray-600">{integration.lastSync}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-gray-900">Documents</p>
                      <p className="text-lg font-bold text-blue-600">{integration.documentsProcessed.toLocaleString()}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-gray-900">API Version</p>
                      <p className="text-lg font-bold text-gray-600">{integration.apiVersion}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-gray-900">Endpoint</p>
                      <p className="text-sm text-gray-600 truncate">{integration.endpoint}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Available Integrations Tab */}
          {activeTab === 'available' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {availableIntegrations.map((integration) => (
                  <div key={integration.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 bg-gray-100 rounded-lg">
                        <integration.icon className="h-6 w-6 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{integration.name}</h3>
                        <p className="text-gray-600">{integration.type}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4">{integration.description}</p>
                    
                    <div className="flex justify-between items-center">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        {integration.category}
                      </span>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        Connect
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Integration Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Global Integration Settings</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Auto-sync enabled</span>
                      <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                        <input type="checkbox" defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                        <label className="toggle-label block overflow-hidden h-6 rounded-full bg-blue-600 cursor-pointer"></label>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Real-time notifications</span>
                      <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                        <input type="checkbox" defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                        <label className="toggle-label block overflow-hidden h-6 rounded-full bg-blue-600 cursor-pointer"></label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">Sync Frequency</label>
                      <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Every 5 minutes</option>
                        <option>Every 15 minutes</option>
                        <option>Every 30 minutes</option>
                        <option>Every hour</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 mb-2">SSL Certificate Validation</label>
                      <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Strict</option>
                        <option>Moderate</option>
                        <option>Disabled (Not Recommended)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">API Timeout (seconds)</label>
                      <input 
                        type="number" 
                        defaultValue={30}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Enable audit logging</span>
                      <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                        <input type="checkbox" defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                        <label className="toggle-label block overflow-hidden h-6 rounded-full bg-blue-600 cursor-pointer"></label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Integrations;