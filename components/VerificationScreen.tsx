import { useState } from 'react';
import { ArrowLeft, ShieldCheck, Upload, CheckCircle2, XCircle, Clock, AlertCircle, CreditCard } from 'lucide-react';
import { toast } from 'sonner';
import type { Screen } from '../App'; 

interface VerificationScreenProps {
  onNavigate: (screen: Screen) => void;
}

type VerificationStatus = 'not_started' | 'pending' | 'approved' | 'rejected';
type DocumentType = 'identity_front' | 'identity_back';

interface VerificationDocument {
  type: DocumentType;
  file?: File;
  preview?: string;
  status: VerificationStatus;
  rejectionReason?: string;
}

export function VerificationScreen({ onNavigate }: VerificationScreenProps) {
  // Load verification status from localStorage
  const savedVerification = localStorage.getItem('userVerification');
  const initialVerification = savedVerification ? JSON.parse(savedVerification) : null;

  const [overallStatus, setOverallStatus] = useState<VerificationStatus>(
    initialVerification?.overallStatus || 'not_started'
  );

  const [documents, setDocuments] = useState<VerificationDocument[]>([
    {
      type: 'identity_front',
      status: initialVerification?.identityFront?.status || 'not_started',
      preview: initialVerification?.identityFront?.preview,
      rejectionReason: initialVerification?.identityFront?.rejectionReason,
    },
    {
      type: 'identity_back',
      status: initialVerification?.identityBack?.status || 'not_started',
      preview: initialVerification?.identityBack?.preview,
      rejectionReason: initialVerification?.identityBack?.rejectionReason,
    },
  ]);

  const getDocumentConfig = (type: DocumentType) => {
    switch (type) {
      case 'identity_front':
        return {
          title: 'Identity Document (Front)',
          description: 'Front side of your Government-issued ID, Passport, or Driver\'s License',
          icon: CreditCard,
          color: 'from-blue-500 to-blue-600',
          borderColor: 'border-blue-500/30',
          bgColor: 'from-blue-500/20 to-blue-600/20',
        };
      case 'identity_back':
        return {
          title: 'Identity Document (Back)',
          description: 'Back side of your Government-issued ID, Passport, or Driver\'s License',
          icon: CreditCard,
          color: 'from-purple-500 to-purple-600',
          borderColor: 'border-purple-500/30',
          bgColor: 'from-purple-500/20 to-purple-600/20',
        };
    }
  };

  const getStatusBadge = (status: VerificationStatus) => {
    switch (status) {
      case 'approved':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 border border-green-500/30 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400">Approved</span>
          </div>
        );
      case 'pending':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
            <Clock className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-yellow-400">Under Review</span>
          </div>
        );
      case 'rejected':
        return (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/20 border border-red-500/30 rounded-lg">
            <XCircle className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-400">Rejected</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-500/20 border border-gray-500/30 rounded-lg">
            <AlertCircle className="w-3 h-3 text-gray-400" />
            <span className="text-xs text-gray-400">Not Uploaded</span>
          </div>
        );
    }
  };

  const handleFileUpload = (type: DocumentType, file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const preview = reader.result as string;
      
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.type === type
            ? { ...doc, file, preview, status: 'not_started' as VerificationStatus }
            : doc
        )
      );
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveDocument = (type: DocumentType) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.type === type
          ? { type, status: 'not_started' as VerificationStatus }
          : doc
      )
    );
  };

  const handleSubmitVerification = () => {
    // Check if all documents are uploaded
    const allUploaded = documents.every((doc) => doc.preview);
    
    if (!allUploaded) {
      toast.error('Please upload both front and back images of your identity document');
      return;
    }

    // Update status to pending
    const updatedDocuments = documents.map((doc) => ({
      ...doc,
      status: 'pending' as VerificationStatus,
    }));
    
    setDocuments(updatedDocuments);
    setOverallStatus('pending');

    // Save to localStorage
    const verificationData = {
      overallStatus: 'pending',
      identityFront: {
        status: 'pending',
        preview: documents.find(d => d.type === 'identity_front')?.preview,
      },
      identityBack: {
        status: 'pending',
        preview: documents.find(d => d.type === 'identity_back')?.preview,
      },
      submittedAt: new Date().toISOString(),
    };
    
    localStorage.setItem('userVerification', JSON.stringify(verificationData));

    toast.success('Verification documents submitted successfully!');
  };

  const canSubmit = documents.every((doc) => doc.preview && doc.status === 'not_started');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-[#e63946]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 left-0 w-80 h-80 bg-gradient-to-tr from-[#fcbf49]/10 to-[#f77f00]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      {/* Header */}
      <div className="sticky top-0 z-20 bg-gradient-to-br from-[#1a1a2e] via-[#0f0f1e] to-[#1a1a2e] overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]"></div>
        
        <div className="relative max-w-2xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('profile')}
                className="w-11 h-11 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center hover:bg-white/20 border border-white/20 transition-all hover:scale-105 active:scale-95"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl flex items-center justify-center border border-green-500/30 backdrop-blur-xl">
                  <ShieldCheck className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <h2 className="text-white mb-0 text-lg">Account Verification</h2>
                  <p className="text-white/60 mb-0 text-xs">Verify your identity to unlock all features</p>
                </div>
              </div>
            </div>
            
            {getStatusBadge(overallStatus)}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 py-8 relative">
        {/* Info Banner */}
        <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-xl rounded-2xl p-5 border border-blue-500/30 mb-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center border border-blue-500/30">
                <AlertCircle className="w-5 h-5 text-blue-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-2">Why verify your account?</h3>
              <ul className="space-y-1.5 text-sm text-white/70">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Enable unlimited withdrawals in USDT</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Increase your account security</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Access premium features and higher contest limits</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Comply with international security standards</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-gradient-to-r from-orange-500/10 to-yellow-500/10 backdrop-blur-xl rounded-2xl p-5 border border-orange-500/30 mb-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-lg flex items-center justify-center border border-orange-500/30">
                <AlertCircle className="w-5 h-5 text-orange-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-2">Important Guidelines</h3>
              <ul className="space-y-1.5 text-sm text-white/70">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Upload clear, high-quality images of both sides of your ID</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Ensure all text and details are clearly visible</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Accepted documents: Government ID, Passport, or Driver's License</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>File size must not exceed 5MB per image</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Document Upload Sections */}
        <div className="space-y-5">
          {documents.map((doc) => {
            const config = getDocumentConfig(doc.type);
            const Icon = config.icon;

            return (
              <div
                key={doc.type}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${config.bgColor} rounded-lg flex items-center justify-center border ${config.borderColor}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white mb-1">{config.title}</h3>
                      <p className="text-sm text-white/60 mb-0">{config.description}</p>
                    </div>
                  </div>
                  {getStatusBadge(doc.status)}
                </div>

                {/* Rejection Reason */}
                {doc.status === 'rejected' && doc.rejectionReason && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 mb-4">
                    <p className="text-sm text-red-400 mb-0">
                      <strong>Rejection Reason:</strong> {doc.rejectionReason}
                    </p>
                  </div>
                )}

                {/* Document Preview or Upload */}
                {doc.preview ? (
                  <div className="relative group">
                    <img
                      src={doc.preview}
                      alt={config.title}
                      className="w-full h-48 object-cover rounded-xl border border-white/20"
                    />
                    {doc.status === 'not_started' && (
                      <button
                        onClick={() => handleRemoveDocument(doc.type)}
                        className="absolute top-3 right-3 w-8 h-8 bg-red-500/90 backdrop-blur-sm rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                      >
                        <XCircle className="w-5 h-5 text-white" />
                      </button>
                    )}
                  </div>
                ) : (
                  <label className="block">
                    <div className="border-2 border-dashed border-white/20 rounded-xl p-8 text-center hover:border-[#e63946]/50 transition-all cursor-pointer group">
                      <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3 group-hover:text-[#e63946] transition-colors" />
                      <p className="text-white/80 mb-1">Click to upload document</p>
                      <p className="text-xs text-white/50 mb-0">
                        Supported formats: JPG, PNG, PDF (Max 5MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          if (file.size > 5 * 1024 * 1024) {
                            toast.error('File size must be less than 5MB');
                            return;
                          }
                          handleFileUpload(doc.type, file);
                        }
                      }}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            );
          })}
        </div>

        {/* Submit Button */}
        <div className="mt-8 pb-8">
          <button
            onClick={handleSubmitVerification}
            disabled={!canSubmit}
            className={`w-full px-6 py-4 rounded-2xl transition-all flex items-center justify-center gap-3 ${
              canSubmit
                ? 'bg-gradient-to-r from-[#e63946] via-[#f77f00] to-[#fcbf49] text-white hover:from-[#c52a36] hover:via-[#e67000] hover:to-[#f0b239] shadow-lg shadow-[#e63946]/30 hover:shadow-[#e63946]/50 hover:scale-105 active:scale-95'
                : 'bg-white/5 text-gray-500 cursor-not-allowed border border-white/10'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span>Submit for Verification</span>
          </button>

          <p className="text-center text-sm text-white/50 mt-4 mb-0">
            Your documents will be reviewed within 24-48 hours
          </p>
        </div>
      </div>
    </div>
  );
}