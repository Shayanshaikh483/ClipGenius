import React, { useState, useEffect } from 'react';
import { Mail, Lock, ArrowRight, CheckCircle2, AlertCircle } from '../common/Icons';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: string | null;
  initialMode?: 'signin' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  selectedPlan,
  initialMode = 'signin'
}) => {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>(selectedPlan ? 'signup' : initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(selectedPlan ? 'signup' : initialMode);
      setErrorMsg(null);
      setConfirmationSent(false);
    }
  }, [isOpen, selectedPlan, initialMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    if (mode === 'signup' && password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signup') {
        const { error, needsEmailConfirmation } = await signUp(email.trim(), password, fullName.trim() || undefined);
        if (error) {
          setErrorMsg(error);
        } else if (needsEmailConfirmation) {
          setConfirmationSent(true);
        } else {
          handleReset();
        }
      } else {
        const { error } = await signIn(email.trim(), password);
        if (error) {
          setErrorMsg(error);
        } else {
          handleReset();
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmationSent(false);
    setErrorMsg(null);
    setEmail('');
    setPassword('');
    setFullName('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={
        selectedPlan
          ? `Get Started with ${selectedPlan}`
          : mode === 'signup'
          ? 'Create your ClipGenius Account'
          : 'Welcome Back to ClipGenius'
      }
      subtitle={
        selectedPlan
          ? `Create your account to continue with the ${selectedPlan} workspace.`
          : mode === 'signup'
          ? 'Start saving and managing your AI video clipping projects.'
          : 'Sign in to access your saved video projects and dashboard.'
      }
      maxWidth="md"
    >
      {confirmationSent ? (
        <div className="text-center py-5 sm:py-6 space-y-3 sm:space-y-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white">
            Check Your Email
          </h4>
          <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed">
            We sent a confirmation link to <span className="text-white font-mono break-all">{email}</span>. Click the link to verify your account, then sign in.
          </p>
          <Button variant="primary" size="md" onClick={handleReset} className="w-full">
            Done
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Mode Switcher Tabs */}
          <div className="flex p-1 bg-black/40 rounded-xl border border-white/5">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setErrorMsg(null);
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                mode === 'signin'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg(null);
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          {errorMsg && (
            <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <div>
                <label className="block text-[11px] sm:text-xs font-medium text-slate-300 mb-1">
                  Full Name (optional)
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-3.5 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 min-h-[44px]"
                />
              </div>
            )}

            <div>
              <label className="block text-[11px] sm:text-xs font-medium text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="creator@channel.com"
                  className="w-full pl-9 pr-3 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 min-h-[44px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-medium text-slate-300 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'signup' ? 'At least 6 characters' : '••••••••••••'}
                  className="w-full pl-9 pr-3 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 min-h-[44px]"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={submitting}
              className="w-full font-bold mt-2"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              {mode === 'signup' ? 'Create Account' : 'Sign In'}
            </Button>
          </form>

          <p className="text-[10px] text-center text-slate-500 leading-tight">
            By continuing, you agree to our Terms of Service and confirm you hold lawful rights to any videos processed.
          </p>
        </div>
      )}
    </Modal>
  );
};
