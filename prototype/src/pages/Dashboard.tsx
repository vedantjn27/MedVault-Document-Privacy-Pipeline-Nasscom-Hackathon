import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp,
  Users,
  Shield,
  BarChart3,
  Activity,
  Zap
} from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalDocuments: 15847,
    processed: 15230,
    pending: 617,
    errors: 24,
    processingTime: 2.3,
    compliance: 99.8
  });

  const [recentActivity] = useState([
    { id: 1, type: 'Patient Record', status: 'completed', time: '2 minutes ago', privacy: 'Patient Portal' },
    { id: 2, type: 'Research Data', status: 'completed', time: '5 minutes ago', privacy: 'Research Sharing' },
    { id: 3, type: 'Insurance Claim', status: 'processing', time: '8 minutes ago', privacy: 'Insurance Processing' },
    { id: 4, type: 'Legal Discovery', status: 'completed', time: '12 minutes ago', privacy: 'Legal Discovery' },
    { id: 5, type: 'Lab Results', status: 'completed', time: '15 minutes ago', privacy: 'Patient Portal' }
  ]);

  const [processingQueue] = useState([
    { id: 1, filename: 'patient_record_2024_001.pdf', type: 'Patient Record', progress: 75 },
    { id: 2, filename: 'lab_results_batch_456.xlsx', type: 'Lab Results', progress: 45 },
    { id: 3, filename: 'radiology_report_789.pdf', type: 'Medical Imaging', progress: 90 },
    { id: 4, filename: 'research_dataset_2024.csv', type: 'Research Data', progress: 30 }
  ]);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Healthcare Document Privacy Overview</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Process New Documents
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Documents</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalDocuments.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500 text-sm font-medium">+12.5%</span>
            <span className="text-gray-500 text-sm ml-1">vs last month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Processed</p>
              <p className="text-2xl font-bold text-green-600">{stats.processed.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-500 text-sm font-medium">96.1%</span>
            <span className="text-gray-500 text-sm ml-1">completion rate</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Avg Processing Time</p>
              <p className="text-2xl font-bold text-blue-600">{stats.processingTime}m</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-500 text-sm font-medium">-45%</span>
            <span className="text-gray-500 text-sm ml-1">faster than manual</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Compliance Score</p>
              <p className="text-2xl font-bold text-green-600">{stats.compliance}%</p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500 text-sm font-medium">HIPAA Compliant</span>
          </div>
        </div>
      </div>

      {/* Processing Queue & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Processing Queue */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Activity className="h-5 w-5 mr-2 text-blue-600" />
                Processing Queue
              </h2>
              <span className="text-sm text-gray-500">{processingQueue.length} active</span>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {processingQueue.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-medium text-gray-900">{item.filename}</p>
                    <p className="text-sm text-gray-500">{item.type}</p>
                  </div>
                  <span className="text-sm font-medium text-blue-600">{item.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-green-600" />
              Recent Activity
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    activity.status === 'completed' ? 'bg-green-100' : 
                    activity.status === 'processing' ? 'bg-blue-100' : 'bg-red-100'
                  }`}>
                    {activity.status === 'completed' ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : activity.status === 'processing' ? (
                      <Clock className="h-4 w-4 text-blue-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{activity.type}</p>
                    <p className="text-sm text-gray-500">{activity.privacy}</p>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions & System Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Zap className="h-5 w-5 mr-2 text-yellow-600" />
              Quick Actions
            </h2>
          </div>
          <div className="p-6 space-y-3">
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Process New Documents</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-5 w-5 text-green-600" />
                <span className="font-medium">Generate Compliance Report</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-purple-600" />
                <span className="font-medium">Manage User Permissions</span>
              </div>
            </button>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Activity className="h-5 w-5 mr-2 text-green-600" />
              System Health
            </h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Processing Engine</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-green-600 font-medium">Operational</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">EMR Integrations</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-green-600 font-medium">Connected</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Compliance Monitor</span>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-green-600 font-medium">Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Levels */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-blue-600" />
              Privacy Configurations
            </h2>
          </div>
          <div className="p-6 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Patient Portal</span>
              <span className="text-blue-600 font-medium">4,523 docs</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Research Sharing</span>
              <span className="text-green-600 font-medium">2,847 docs</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Insurance Processing</span>
              <span className="text-purple-600 font-medium">3,221 docs</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Legal Discovery</span>
              <span className="text-orange-600 font-medium">1,639 docs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;