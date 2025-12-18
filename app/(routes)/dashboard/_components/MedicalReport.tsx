"use client"
import React from 'react'
import { Button } from "@/components/ui/button"
import { FileText, Download, Calendar, User } from 'lucide-react'

type MedicalReportProps = {
  report: {
    chief_complaint?: string;
    history?: string;
    assessment?: string;
    plan?: string;
    follow_up?: string;
    prescription?: string;
  };
  conversation?: Array<{role: string, text: string}>;
  sessionDetails?: {
    selectedDoctor?: {
      specialist: string;
      image: string;
    };
    notes?: string;
    createOn?: string;
  };
  onDownload?: () => void;
}

function MedicalReport({ report, conversation, sessionDetails, onDownload }: MedicalReportProps) {
  return (
    <div className="bg-white border rounded-lg shadow-sm p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <FileText className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Medical Report</h1>
            <p className="text-gray-600">AI-Generated Diagnosis Report</p>
          </div>
        </div>
        <Button onClick={onDownload} variant="outline" className="flex items-center gap-2">
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
      </div>

      {/* Doctor Info */}
      {sessionDetails?.selectedDoctor && (
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <img 
              src={`/${sessionDetails.selectedDoctor.image}`} 
              alt="Doctor" 
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900">{sessionDetails.selectedDoctor.specialist}</h3>
              <p className="text-sm text-gray-600">Consulting Physician</p>
            </div>
          </div>
        </div>
      )}

      {/* Report Content */}
      <div className="space-y-6">
        {/* Chief Complaint */}
        <div className="border-l-4 border-blue-500 pl-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Chief Complaint</h2>
          <p className="text-gray-700">{report.chief_complaint || 'Not specified'}</p>
        </div>

        {/* History */}
        <div className="border-l-4 border-green-500 pl-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">History of Present Illness</h2>
          <p className="text-gray-700">{report.history || 'No detailed history provided'}</p>
        </div>

        {/* Assessment */}
        <div className="border-l-4 border-yellow-500 pl-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Assessment</h2>
          <p className="text-gray-700">{report.assessment || 'Assessment pending'}</p>
        </div>

        {/* Plan */}
        <div className="border-l-4 border-purple-500 pl-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Treatment Plan</h2>
          <p className="text-gray-700">{report.plan || 'No specific plan outlined'}</p>
        </div>

        {/* Follow-up */}
        <div className="border-l-4 border-red-500 pl-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Follow-up Instructions</h2>
          <p className="text-gray-700">{report.follow_up || 'No follow-up instructions provided'}</p>
        </div>

        {/* Prescription */}
        {report.prescription && (
          <div className="border-l-4 border-green-600 pl-4 bg-green-50 p-4 rounded">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">💊 Prescription</h2>
            <p className="text-gray-700 font-medium">{report.prescription}</p>
          </div>
        )}

        {/* Conversation History */}
        {conversation && conversation.length > 0 && (
          <div className="border-l-4 border-blue-600 pl-4 bg-blue-50 p-4 rounded">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">💬 Conversation History</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {conversation.map((msg, idx) => (
                <div key={idx} className={`p-3 rounded-lg ${
                  msg.role === 'user' 
                    ? 'bg-blue-100 ml-4' 
                    : 'bg-gray-100 mr-4'
                }`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-gray-600">
                      {msg.role === 'user' ? '👤 You' : '🤖 AI Doctor'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-800">{msg.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-8 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{sessionDetails?.createOn ? new Date(sessionDetails.createOn).toLocaleDateString() : 'Date not available'}</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>AI Medical Assistant</span>
            </div>
          </div>
          <p className="text-xs text-gray-400">This report is generated by AI and should not replace professional medical advice.</p>
        </div>
      </div>
    </div>
  )
}

export default MedicalReport
