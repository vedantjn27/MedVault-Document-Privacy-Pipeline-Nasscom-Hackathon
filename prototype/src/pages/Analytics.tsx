import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Shield, 
  Users, 
  FileText,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Download
} from 'lucide-react';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('processing');

  const metrics = [
    { id: 'processing', name: 'Processing Volume', icon: FileText, color: 'blue' },
    { id: 'compliance', name: 'Compliance Metrics', icon: Shield, color: 'green' },
    { id: 'performance', name: 'Performance Analytics', icon: Clock, color: 'purple' },
    { id: 'users', name: 'User Activity', icon: Users, color: 'orange' }
  ];

  const processingData = [
    { month: 'Jan', documents: 1200, processed: 1150, errors: 50 },
    { month: 'Feb', documents: 1400, processed: 1380, errors: 20 },
    { month: 'Mar', documents: 1600, processed: 1590, errors: 10 },
    { month: 'Apr', documents: 1800, processed: 1795, errors: 5 },
    { month: 'May', documents: 2000, processed: 1998, errors: 2 },
    { month: 'Jun', documents: 2200, processed: 2195, errors: 5 }
  ];

  const complianceMetrics = [
    { category: 'HIPAA Compliance', score: 99.8, trend: '+0.2%' },
    { category: 'Data Accuracy', score: 99.5, trend: '+0.1%' },
    { category: 'Processing Speed', score: 98.9, trend: '+1.2%' },
    { category: 'Error Rate', score: 99.7, trend: '-0.3%' }
  ];

  const privacyBreakdown = [
    { type: 'Patient Portal', count: 4523, percentage: 38, color: 'blue' },
    { type: 'Research Sharing', count: 2847, percentage: 24, color: 'green' },
    { type: 'Insurance Processing', count: 3221, percentage: 27, color: 'purple' },
    { type: 'Legal Discovery', count: 1639, percentage: 11, color: 'orange' }
  ];

  const recentAlerts = [
    { id: 1, type: 'warning', message: 'Processing queue above normal capacity', time: '2 hours ago' },
    { id: 2, type: 'info', message: 'Weekly compliance report generated', time: '1 day ago' },
    { id: 3, type: 'success', message: 'EMR integration successfully updated', time: '2 days ago' }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-1">Comprehensive insights into document processing and compliance</p>
        </div>
        <div className="flex space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Documents Processed</p>
              <p className="text-2xl font-bold text-gray-900">15,847</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500 text-sm font-medium">+18.2%</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Avg Processing Time</p>
              <p className="text-2xl font-bold text-gray-900">2.3m</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-full">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-500 text-sm font-medium">-22.1%</span>
            <span className="text-gray-500 text-sm ml-1">vs manual</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Compliance Score</p>
              <p className="text-2xl font-bold text-gray-900">99.8%</p>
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

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Active Users</p>
              <p className="text-2xl font-bold text-gray-900">847</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-full">
              <Users className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-green-500 text-sm font-medium">+5.7%</span>
            <span className="text-gray-500 text-sm ml-1">this month</span>
          </div>
        </div>
      </div>

      {/* Metric Selection */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <div className="flex space-x-4 mb-6">
          {metrics.map((metric) => (
            <button
              key={metric.id}
              onClick={() => setSelectedMetric(metric.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                selectedMetric === metric.id
                  ? `bg-${metric.color}-100 text-${metric.color}-700`
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <metric.icon className="h-4 w-4" />
              <span>{metric.name}</span>
            </button>
          ))}
        </div>

        {/* Processing Volume Chart */}
        {selectedMetric === 'processing' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Processing Volume</h3>
            <div className="h-64 bg-gray-50 rounded-lg flex items-end justify-around p-4">
              {processingData.map((data, index) => (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div className="flex space-x-1">
                    <div 
                      className="w-4 bg-blue-500 rounded-t"
                      style={{ height: `${(data.processed / 2200) * 160}px` }}
                    ></div>
                    <div 
                      className="w-4 bg-red-300 rounded-t"
                      style={{ height: `${(data.errors / 2200) * 160}px` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600">{data.month}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-sm text-gray-600">Processed Successfully</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-300 rounded"></div>
                <span className="text-sm text-gray-600">Errors</span>
              </div>
            </div>
          </div>
        )}

        {/* Compliance Metrics */}
        {selectedMetric === 'compliance' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {complianceMetrics.map((metric, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-gray-900">{metric.category}</h4>
                    <span className="text-sm text-green-600">{metric.trend}</span>
                  </div>
                  <div className="flex items-end space-x-2">
                    <span className="text-2xl font-bold text-gray-900">{metric.score}%</span>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${metric.score}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Performance Analytics */}
        {selectedMetric === 'performance' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Analytics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-2">Average Processing Time</h4>
                <p className="text-3xl font-bold text-purple-600">2.3m</p>
                <p className="text-sm text-gray-600 mt-2">95% faster than manual</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-900 mb-2">Throughput</h4>
                <p className="text-3xl font-bold text-green-600">487</p>
                <p className="text-sm text-gray-600 mt-2">documents per hour</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <Shield className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <h4 className="font-semibent text-gray-900 mb-2">Uptime</h4>
                <p className="text-3xl font-bold text-blue-600">99.9%</p>
                <p className="text-sm text-gray-600 mt-2">last 30 days</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Privacy Level Breakdown & Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Privacy Level Breakdown */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy Level Distribution</h3>
          <div className="space-y-4">
            {privacyBreakdown.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full bg-${item.color}-500`}></div>
                  <span className="text-gray-900">{item.type}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gray-600">{item.count.toLocaleString()}</span>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`bg-${item.color}-500 h-2 rounded-full`} 
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500 w-8">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                <div className={`p-1 rounded-full ${
                  alert.type === 'warning' ? 'bg-yellow-100' :
                  alert.type === 'success' ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  {alert.type === 'warning' ? (
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  ) : alert.type === 'success' ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <BarChart3 className="h-4 w-4 text-blue-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{alert.message}</p>
                  <p className="text-sm text-gray-500">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;