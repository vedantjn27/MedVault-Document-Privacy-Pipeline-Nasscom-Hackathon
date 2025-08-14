import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  Image, 
  Database, 
  Settings, 
  Download,
  Eye,
  Clock,
  CheckCircle,
  AlertTriangle,
  X,
  Play
} from 'lucide-react';

const DocumentProcessor = () => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [privacyLevel, setPrivacyLevel] = useState('patient-portal');
  const [processing, setProcessing] = useState(false);
  const [processedDocs, setProcessedDocs] = useState([]);

  const privacyLevels = [
    {
      id: 'patient-portal',
      name: 'Patient Portal',
      description: 'Remove other patients\' information while preserving patient\'s own data',
      color: 'blue'
    },
    {
      id: 'research-sharing',
      name: 'Research Sharing',
      description: 'Comprehensive deidentification for research purposes',
      color: 'green'
    },
    {
      id: 'insurance-processing',
      name: 'Insurance Processing',
      description: 'Preserve treatment details relevant to claims processing',
      color: 'purple'
    },
    {
      id: 'legal-discovery',
      name: 'Legal Discovery',
      description: 'Comprehensive redaction for litigation environments',
      color: 'orange'
    }
  ];

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      type: file.type,
      size: file.size,
      status: 'ready'
    }));
    setSelectedFiles(prev => [...prev, ...newFiles]);
  };

  const removeFile = (id) => {
    setSelectedFiles(prev => prev.filter(file => file.id !== id));
  };

  const processDocuments = async () => {
    setProcessing(true);
    
    // Simulate processing with progress updates
    const updatedFiles = selectedFiles.map(file => ({
      ...file,
      status: 'processing',
      progress: 0
    }));
    setSelectedFiles(updatedFiles);

    // Simulate processing progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setSelectedFiles(prev => prev.map(file => ({
        ...file,
        progress: i
      })));
    }

    // Complete processing
    const completedDocs = selectedFiles.map(file => ({
      ...file,
      status: 'completed',
      progress: 100,
      processedAt: new Date(),
      privacyLevel: privacyLevels.find(level => level.id === privacyLevel).name,
      entitiesRemoved: Math.floor(Math.random() * 50) + 10,
      complianceScore: 99.5 + Math.random() * 0.5
    }));

    setProcessedDocs(prev => [...prev, ...completedDocs]);
    setSelectedFiles([]);
    setProcessing(false);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type) => {
    if (type.includes('image')) return <Image className="h-5 w-5" />;
    if (type.includes('pdf')) return <FileText className="h-5 w-5" />;
    return <Database className="h-5 w-5" />;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Document Processor</h1>
          <p className="text-gray-600 mt-1">Upload and process healthcare documents with AI-powered privacy protection</p>
        </div>
        <div className="flex space-x-3">
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Settings className="h-4 w-4 inline mr-2" />
            Configure
          </button>
        </div>
      </div>

      {/* Privacy Level Selection */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Privacy Level</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {privacyLevels.map((level) => (
            <div
              key={level.id}
              className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                privacyLevel === level.id
                  ? `border-${level.color}-500 bg-${level.color}-50`
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setPrivacyLevel(level.id)}
            >
              <div className={`w-4 h-4 rounded-full mb-3 ${
                privacyLevel === level.id ? `bg-${level.color}-500` : 'bg-gray-300'
              }`}></div>
              <h3 className="font-semibold text-gray-900 mb-2">{level.name}</h3>
              <p className="text-sm text-gray-600">{level.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* File Upload */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-blue-400 transition-colors">
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload Healthcare Documents</h3>
          <p className="text-gray-600 mb-6">
            Supported formats: PDF, DICOM, HL7 FHIR, Images (JPG, PNG), Excel, Word
          </p>
          <input
            type="file"
            multiple
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
            accept=".pdf,.jpg,.jpeg,.png,.xlsx,.docx,.csv,.xml,.json"
          />
          <label
            htmlFor="file-upload"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors inline-block"
          >
            Select Files
          </label>
          <p className="text-sm text-gray-500 mt-4">or drag and drop files here</p>
        </div>
      </div>

      {/* Selected Files */}
      {selectedFiles.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Selected Files ({selectedFiles.length})</h2>
            <button
              onClick={processDocuments}
              disabled={processing}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
            >
              <Play className="h-4 w-4" />
              <span>{processing ? 'Processing...' : 'Process Documents'}</span>
            </button>
          </div>

          <div className="space-y-3">
            {selectedFiles.map((file) => (
              <div key={file.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    {getFileIcon(file.type)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {file.status === 'processing' && (
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${file.progress || 0}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-blue-600">{file.progress}%</span>
                    </div>
                  )}
                  
                  {file.status === 'ready' && (
                    <button
                      onClick={() => removeFile(file.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Processed Documents */}
      {processedDocs.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Processed Documents ({processedDocs.length})</h2>
          
          <div className="space-y-4">
            {processedDocs.map((doc) => (
              <div key={doc.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{doc.name}</p>
                      <p className="text-sm text-gray-500">
                        Processed for {doc.privacyLevel} • {doc.processedAt.toLocaleTimeString()}
                      </p>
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="font-medium text-blue-900">Entities Removed</p>
                    <p className="text-2xl font-bold text-blue-600">{doc.entitiesRemoved}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="font-medium text-green-900">Compliance Score</p>
                    <p className="text-2xl font-bold text-green-600">{doc.complianceScore.toFixed(1)}%</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <p className="font-medium text-purple-900">Processing Time</p>
                    <p className="text-2xl font-bold text-purple-600">2.1m</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentProcessor;