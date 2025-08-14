import React, { useState } from 'react';
import { 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  FileText,
  Download,
  Eye,
  Search,
  Calendar,
  Filter,
  AlertCircle,
  Lock
} from 'lucide-react';

const Compliance = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedReport, setSelectedReport] = useState(null);

  const complianceOverview = {
    overallScore: 99.8,
    hipaaCompliance: 99.9,
    dataAccuracy: 99.5,
    auditReadiness: 100,
    lastAudit: '2024-01-15',
    nextAudit: '2024-07-15'
  };

  const auditTrail = [
    {
      id: 1,
      timestamp: '2024-01-20 14:32:15',
      user: 'Dr. Sarah Johnson',
      action: 'Document Processed',
      document: 'patient_record_2024_001.pdf',
      privacyLevel: 'Patient Portal',
      status: 'success',
      details: '47 entities redacted, HIPAA validation passed'
    },
    {
      id: 2,
      timestamp: '2024-01-20 14:28:42',
      user: 'System Admin',
      action: 'Privacy Configuration Updated',
      document: 'Research Sharing Template',
      privacyLevel: 'Research Sharing',
      status: 'success',
      details: 'Updated deidentification parameters'
    },
    {
      id: 3,
      timestamp: '2024-01-20 14:15:33',
      user: 'Dr. Michael Chen',
      action: 'Compliance Report Generated',
      document: 'Monthly_Compliance_Report.pdf',
      privacyLevel: 'Administrative',
      status: 'success',
      details: 'Generated comprehensive compliance report'
    },
    {
      id: 4,
      timestamp: '2024-01-20 13:45:21',
      user: 'Jane Smith',
      action: 'Document Processing Failed',
      document: 'corrupted_file.pdf',
      privacyLevel: 'Patient Portal',
      status: 'error',
      details: 'File corruption detected, processing aborted'
    }
  ];

  const complianceReports = [
    {
      id: 1,
      title: 'HIPAA Compliance Report - January 2024',
      type: 'Monthly',
      generated: '2024-01-31',
      status: 'completed',
      score: 99.8,
      violations: 0,
      size: '2.3 MB'
    },
    {
      id: 2,
      title: 'Data Privacy Assessment - Q4 2023',
      type: 'Quarterly',
      generated: '2024-01-02',
      status: 'completed',
      score: 99.5,
      violations: 1,
      size: '5.7 MB'
    },
    {
      id: 3,
      title: 'Audit Trail Summary - December 2023',
      type: 'Monthly',
      generated: '2023-12-31',
      status: 'completed',
      score: 99.9,
      violations: 0,
      size: '1.8 MB'
    }
  ];

  const riskAssessments = [
    {
      id: 1,
      category: 'Data Processing',
      risk: 'Low',
      score: 92,
      issues: 2,
      lastReview: '2024-01-15'
    },
    {
      id: 2,
      category: 'User Access Control',
      risk: 'Very Low',
      score: 98,
      issues: 0,
      lastReview: '2024-01-18'
    },
    {
      id: 3,
      category: 'System Integration',
      risk: 'Medium',
      score: 85,
      issues: 5,
      lastReview: '2024-01-12'
    },
    {
      id: 4,
      category: 'Audit Compliance',
      risk: 'Very Low',
      score: 100,
      issues: 0,
      lastReview: '2024-01-20'
    }
  ];

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'very low': return 'green';
      case 'low': return 'blue';
      case 'medium': return 'yellow';
      case 'high': return 'orange';
      case 'very high': return 'red';
      default: return 'gray';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Compliance Management</h1>
          <p className="text-gray-600 mt-1">HIPAA compliance monitoring and audit trail management</p>
        </div>
        <div className="flex space-x-3">
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Schedule Audit</span>
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Overall Compliance</p>
              <p className="text-3xl font-bold text-green-600">{complianceOverview.overallScore}%</p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full" 
                style={{ width: `${complianceOverview.overallScore}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">HIPAA Compliance</p>
              <p className="text-3xl font-bold text-blue-600">{complianceOverview.hipaaCompliance}%</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full">
              <Lock className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-500 text-sm font-medium">Fully Compliant</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Data Accuracy</p>
              <p className="text-3xl font-bold text-purple-600">{complianceOverview.dataAccuracy}%</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-full">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <span className="text-gray-500 text-sm">Error rate: 0.5%</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Audit Readiness</p>
              <p className="text-3xl font-bold text-green-600">{complianceOverview.auditReadiness}%</p>
            </div>
            <div className="p-3 bg-green-50 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-500">Next audit: {complianceOverview.nextAudit}</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6 py-4">
            {[
              { id: 'overview', name: 'Overview', icon: Shield },
              { id: 'audit', name: 'Audit Trail', icon: FileText },
              { id: 'reports', name: 'Compliance Reports', icon: Download },
              { id: 'risk', name: 'Risk Assessment', icon: AlertTriangle }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-2">HIPAA Safe Harbor Method</h4>
                    <p className="text-green-700 mb-3">All 18 identifiers are automatically detected and removed</p>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <span className="text-green-600 font-medium">100% Compliant</span>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">Expert Determination</h4>
                    <p className="text-blue-700 mb-3">Advanced statistical disclosure control methods applied</p>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="text-blue-600 font-medium">Validated</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Recent Compliance Activities</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span>Monthly compliance validation completed</span>
                    </div>
                    <span className="text-sm text-gray-500">2 hours ago</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span>Audit trail backup successfully created</span>
                    </div>
                    <span className="text-sm text-gray-500">1 day ago</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span>Privacy policy updates implemented</span>
                    </div>
                    <span className="text-sm text-gray-500">3 days ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Audit Trail Tab */}
          {activeTab === 'audit' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">Audit Trail</h3>
                <div className="flex space-x-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                      type="text"
                      placeholder="Search audit logs..."
                      className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <Filter className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {auditTrail.map((entry) => (
                  <div key={entry.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        {getStatusIcon(entry.status)}
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-gray-900">{entry.action}</span>
                            <span className="text-sm text-gray-500">by {entry.user}</span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{entry.document}</p>
                          <p className="text-xs text-gray-500">{entry.details}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-gray-500">{entry.timestamp}</span>
                        <div className={`inline-block px-2 py-1 rounded text-xs font-medium ml-2 ${
                          entry.privacyLevel === 'Patient Portal' ? 'bg-blue-100 text-blue-800' :
                          entry.privacyLevel === 'Research Sharing' ? 'bg-green-100 text-green-800' :
                          entry.privacyLevel === 'Insurance Processing' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {entry.privacyLevel}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Compliance Reports Tab */}
          {activeTab === 'reports' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">Compliance Reports</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Generate New Report
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {complianceReports.map((report) => (
                  <div key={report.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">{report.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <span>{report.type} Report</span>
                          <span>Generated: {report.generated}</span>
                          <span>{report.size}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">Compliance Score:</span>
                            <span className="font-semibold text-green-600">{report.score}%</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">Violations:</span>
                            <span className={`font-semibold ${report.violations === 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {report.violations}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-700 p-2 rounded-lg hover:bg-green-50 transition-colors">
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Risk Assessment Tab */}
          {activeTab === 'risk' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Risk Assessment Matrix</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {riskAssessments.map((assessment) => (
                  <div key={assessment.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h4 className="font-semibold text-gray-900">{assessment.category}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium bg-${getRiskColor(assessment.risk)}-100 text-${getRiskColor(assessment.risk)}-800`}>
                        {assessment.risk} Risk
                      </span>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Risk Score</span>
                        <span className="font-semibold text-gray-900">{assessment.score}/100</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-${getRiskColor(assessment.risk)}-500 h-2 rounded-full`} 
                          style={{ width: `${assessment.score}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600">Open Issues: {assessment.issues}</span>
                        <span className="text-gray-500">Reviewed: {assessment.lastReview}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Compliance;