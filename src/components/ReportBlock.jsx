import React, { useState } from 'react';
import { Flag, Ban, AlertTriangle, X, Shield, CheckCircle } from 'lucide-react';
import { ref, set, push } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

const REPORT_REASONS = [
  { id: 'harassment', label: 'Harassment or bullying', icon: '🚫' },
  { id: 'inappropriate', label: 'Inappropriate content', icon: '⚠️' },
  { id: 'self-harm', label: 'Encouraging self-harm', icon: '🆘' },
  { id: 'spam', label: 'Spam or scam', icon: '📧' },
  { id: 'impersonation', label: 'Impersonation', icon: '🎭' },
  { id: 'other', label: 'Other', icon: '📝' }
];

// Report Modal Component
export const ReportModal = ({ peer, isOpen, onClose }) => {
  const { user } = useAuth();
  const [selectedReason, setSelectedReason] = useState(null);
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen || !peer) return null;

  const handleSubmit = async () => {
    if (!selectedReason) return;
    setSubmitting(true);

    try {
      const reportRef = push(ref(db, 'reports'));
      await set(reportRef, {
        reporterId: user.id,
        reporterName: user.name,
        reportedId: peer.id,
        reportedName: peer.name,
        reason: selectedReason,
        details: details.trim(),
        timestamp: Date.now(),
        status: 'pending'
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Failed to submit report:', err);
      // Report submission failed — user sees the modal still open
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSelectedReason(null);
    setDetails('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-md w-full p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        {submitted ? (
          // Success state
          <div className="text-center">
            <div className="bg-emerald-100 dark:bg-emerald-900/40 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-teal-600 dark:text-teal-400" />
            </div>
            <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 mb-2">Report Submitted</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              Thank you for helping keep SoulSync safe. Our team will review this report.
            </p>
            <button
              onClick={handleClose}
              className="px-6 py-3 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-rose-100 dark:bg-rose-900/40 p-2 rounded-xl">
                  <Flag size={20} className="text-rose-600 dark:text-rose-400" />
                </div>
                <div>
                  <h3 className="font-black text-slate-800 dark:text-slate-100">Report User</h3>
                  <p className="text-xs text-slate-400">Reporting: {peer.name}</p>
                </div>
              </div>
              <button onClick={handleClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors">
                <X size={20} className="text-slate-400" />
              </button>
            </div>

            {/* Reason Selection */}
            <div className="space-y-2 mb-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                Select a reason
              </p>
              {REPORT_REASONS.map(reason => (
                <button
                  key={reason.id}
                  onClick={() => setSelectedReason(reason.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-xl text-left transition-all ${
                    selectedReason === reason.id
                      ? 'bg-rose-50 dark:bg-rose-900/30 border-2 border-rose-300 dark:border-rose-700'
                      : 'bg-slate-50 dark:bg-slate-700/50 border-2 border-transparent hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <span className="text-lg">{reason.icon}</span>
                  <span className={`text-sm font-medium ${
                    selectedReason === reason.id 
                      ? 'text-rose-700 dark:text-rose-300' 
                      : 'text-slate-600 dark:text-slate-300'
                  }`}>{reason.label}</span>
                </button>
              ))}
            </div>

            {/* Additional Details */}
            <div className="mb-6">
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Add any additional details (optional)..."
                maxLength={500}
                className="w-full h-20 bg-slate-50 dark:bg-slate-700 border-none rounded-xl p-3 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-rose-400 resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleClose}
                className="flex-1 py-3 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!selectedReason || submitting}
                className="flex-1 py-3 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-700 disabled:opacity-50 transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Report'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// Block Confirmation Modal
export const BlockModal = ({ peer, isOpen, onClose, onBlock }) => {
  const [blocking, setBlocking] = useState(false);

  if (!isOpen || !peer) return null;

  const handleBlock = async () => {
    setBlocking(true);
    try {
      await onBlock(peer);
      onClose();
    } catch (err) {
      console.error('Failed to block user:', err);
    } finally {
      setBlocking(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-3xl max-w-sm w-full p-8 shadow-2xl animate-in zoom-in-95 duration-200 text-center">
        <div className="bg-rose-100 dark:bg-rose-900/40 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Ban size={32} className="text-rose-600 dark:text-rose-400" />
        </div>
        <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 mb-2">Block {peer.name}?</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 leading-relaxed">
          They won't be able to message you or see you in matches. You can unblock them from settings.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-xl font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleBlock}
            disabled={blocking}
            className="flex-1 py-3 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-700 disabled:opacity-50 transition-colors flex items-center justify-center space-x-2"
          >
            <Ban size={16} />
            <span>{blocking ? 'Blocking...' : 'Block User'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Inline Report/Block Buttons for ChatView header
export const ReportBlockButtons = ({ peer, onReportClick, onBlockClick }) => {
  return (
    <div className="flex items-center space-x-1">
      <button
        onClick={onReportClick}
        className="p-2 bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-rose-500 rounded-xl transition-all"
        title="Report user"
      >
        <Flag size={16} />
      </button>
      <button
        onClick={onBlockClick}
        className="p-2 bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-rose-500 rounded-xl transition-all"
        title="Block user"
      >
        <Ban size={16} />
      </button>
    </div>
  );
};

export default { ReportModal, BlockModal, ReportBlockButtons };
