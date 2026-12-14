import React, { useState, useEffect, useRef } from 'react';
import { X, Mail, Lock, User, ArrowRight, GraduationCap, Check, CheckCircle2, ArrowLeft } from 'lucide-react';
import { playClickSound, playSuccessSound, playErrorSound } from '../utils/audio';
import { isSupabaseConfigured } from '../supabase/config';
import {
  loginWithEmail,
  registerWithEmail,
  loginWithGoogle,
  loginWithGoogleIdToken,
  generateGoogleOAuthNonce,
  getGoogleOAuthClientId,
  generateUuid,
  requestPasswordReset,
} from '../services/authService';

function CustomCheckbox({
  id,
  checked,
  onChange,
  children,
  isError = false,
  variant = 'coral',
  className = ''
}) {
  const isEmerald = variant === 'emerald';

  return (
    <label
      htmlFor={id}
      className={`relative flex items-start gap-3 p-3 rounded-2xl border transition-all duration-200 cursor-pointer select-none group ${
        isError
          ? 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-400 dark:border-rose-600 shadow-xs ring-1 ring-rose-400/40'
          : checked
            ? isEmerald
              ? 'bg-emerald-50/70 dark:bg-[#162B21]/50 border-emerald-400/50 dark:border-emerald-700/60 shadow-xs'
              : 'bg-gradient-to-r from-orange-50/90 to-[#FFF9F2] dark:from-[#2A1D1A]/70 dark:to-[#1E293B] border-[#E85D3F]/40 dark:border-[#E85D3F]/40 shadow-xs'
            : 'bg-white/80 dark:bg-[#131B24]/80 border-[#F1E5D8] dark:border-[#2B3A4F] hover:border-[#E85D3F]/40 hover:bg-[#FFF9F2]/40 dark:hover:bg-[#1A2533]/50'
      } ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only peer"
      />

      <div
        className={`mt-0.5 w-5 h-5 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 active:scale-90 ${
          checked
            ? isEmerald
              ? 'bg-gradient-to-br from-[#45B97C] to-[#2E8B57] border-2 border-[#45B97C] shadow-xs shadow-emerald-500/25 scale-100'
              : 'bg-gradient-to-br from-[#E85D3F] to-[#CB4529] border-2 border-[#E85D3F] shadow-xs shadow-[#E85D3F]/30 scale-100'
            : isError
              ? 'border-2 border-rose-400 dark:border-rose-500 bg-white dark:bg-[#131B24]'
              : 'border-2 border-gray-300 dark:border-gray-600 bg-gray-50/80 dark:bg-[#1A2533] group-hover:border-[#E85D3F] dark:group-hover:border-[#E85D3F]'
        }`}
      >
        <Check
          size={13}
          strokeWidth={3.5}
          className={`text-white transition-all duration-200 ${
            checked ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-45'
          }`}
        />
      </div>

      <div className="text-xs leading-relaxed min-w-0 flex-1">
        {children}
      </div>
    </label>
  );
}

export default function AuthModal({ isOpen, onClose, initialMode = 'login', onLoginSuccess, setActiveTab }) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'register'
  const [selectedRole, setSelectedRole] = useState('student'); // 'student' | 'teacher'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    level: 'HSK 1 - Sơ cấp'
  });
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [gisReady, setGisReady] = useState(false);
  const googleClientId = getGoogleOAuthClientId();
  const googleBtnRef = useRef(null);
  const latestAuthStateRef = useRef({ agreeTerms, selectedRole, onLoginSuccess, onClose });
  latestAuthStateRef.current = { agreeTerms, selectedRole, onLoginSuccess, onClose };

  const handleLegalNav = (tab, e) => {
    if (e) e.stopPropagation();
    if (e.ctrlKey || e.metaKey || e.button === 1) return;
    if (setActiveTab) {
      e.preventDefault();
      setActiveTab(tab);
      onClose();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Direct Google Identity Services (signInWithIdToken) so Google displays hanzigo.io.vn instead of *.supabase.co
  useEffect(() => {
    if (!isOpen || mode === 'forgot' || !isSupabaseConfigured || !googleClientId) {
      setGisReady(false);
      return undefined;
    }

    let cancelled = false;

    const initGoogleIdentity = async () => {
      try {
        if (!window.google?.accounts?.id) {
          await new Promise((resolve, reject) => {
            const existingScript = document.querySelector(
              'script[src="https://accounts.google.com/gsi/client"]'
            );
            if (existingScript) {
              if (window.google?.accounts?.id) {
                resolve();
                return;
              }
              existingScript.addEventListener('load', resolve, { once: true });
              existingScript.addEventListener('error', reject, { once: true });
              return;
            }
            const script = document.createElement('script');
            script.src = 'https://accounts.google.com/gsi/client';
            script.async = true;
            script.defer = true;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
          });
        }

        if (cancelled || !window.google?.accounts?.id || !googleBtnRef.current) return;

        const { rawNonce, hashedNonce } = await generateGoogleOAuthNonce();
        if (cancelled || !googleBtnRef.current) return;

        window.google.accounts.id.initialize({
          client_id: googleClientId,
          nonce: hashedNonce,
          use_fedcm_for_prompt: true,
          callback: async (response) => {
            const {
              agreeTerms: termsAgreed,
              selectedRole: roleNow,
              onLoginSuccess: notifySuccess,
              onClose: closeModal,
            } = latestAuthStateRef.current;

            if (!termsAgreed) {
              playErrorSound();
              setError(
                'Vui lòng đọc và tích chọn đồng ý với Điều khoản sử dụng & Chính sách bảo mật trước khi tiếp tục.'
              );
              return;
            }
            if (!response?.credential) {
              playErrorSound();
              setError('Không nhận được mã xác thực từ Google. Vui lòng thử lại.');
              return;
            }

            playClickSound();
            setLoading(true);
            setError('');
            try {
              localStorage.setItem('hanzigo_oauth_intended_role', roleNow);
              const userData = await loginWithGoogleIdToken(response.credential, rawNonce);
              playSuccessSound();
              notifySuccess(userData);
              closeModal();
            } catch (err) {
              playErrorSound();
              setError('Không thể đăng nhập Google: ' + (err?.message || 'Vui lòng thử lại sau.'));
            } finally {
              setLoading(false);
            }
          },
        });

        googleBtnRef.current.innerHTML = '';
        window.google.accounts.id.renderButton(googleBtnRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          locale: 'vi',
          width: Math.min(360, googleBtnRef.current.offsetWidth || 360),
        });
        setGisReady(true);
      } catch {
        if (!cancelled) setGisReady(false);
      }
    };

    initGoogleIdentity();
    return () => {
      cancelled = true;
    };
  }, [isOpen, mode, googleClientId]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    // Handle Forgot Password flow
    if (mode === 'forgot') {
      if (!formData.email.trim() || !formData.email.includes('@')) {
        setError('Vui lòng nhập địa chỉ email hợp lệ.');
        return;
      }

      setLoading(true);
      playClickSound();

      try {
        const res = await requestPasswordReset(formData.email);
        playSuccessSound();
        setSuccessMsg(res.message || 'Liên kết đặt lại mật khẩu đã được gửi đến email của bạn. Vui lòng kiểm tra hộp thư.');
      } catch (err) {
        playErrorSound();
        setError(err.message || 'Có lỗi xảy ra khi gửi yêu cầu khôi phục mật khẩu. Vui lòng thử lại sau.');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (mode === 'register' && !formData.name.trim()) {
      setError('Vui lòng nhập họ và tên của bạn.');
      return;
    }
    if (!formData.email.includes('@')) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Mật khẩu cần tối thiểu 6 ký tự.');
      return;
    }

    if (!agreeTerms) {
      setError('Vui lòng đọc và tích chọn đồng ý với Điều khoản sử dụng & Chính sách bảo mật.');
      return;
    }

    setLoading(true);
    playClickSound();

    try {
      if (isSupabaseConfigured) {
        // Real Supabase Authentication
        let userData;
        if (mode === 'register') {
          userData = await registerWithEmail(
            formData.email,
            formData.password,
            formData.name,
            formData.level,
            selectedRole
          );
        } else {
          userData = await loginWithEmail(formData.email, formData.password, selectedRole);
        }
        playSuccessSound();
        onLoginSuccess(userData);
        onClose();
      } else {
        // Local Fallback simulation if Firebase/Supabase env keys are not added yet
        setTimeout(() => {
          playSuccessSound();
          const customAvatar = localStorage.getItem('hanzigo_custom_avatar');
          const generatedId = generateUuid();
          const isTeacher = selectedRole === 'teacher';
          const defaultName = isTeacher ? 'Thầy cô HanziGo' : 'Học viên HanziGo';
          const finalRole = isTeacher ? 'teacher' : 'student';
          const userData = {
            uid: generatedId,
            id: generatedId,
            name: mode === 'register' ? formData.name : (formData.email.split('@')[0] || defaultName),
            email: formData.email,
            level: formData.level,
            role: finalRole,
            avatar: customAvatar || null,
            streak: 0,
            xp: 50,
            wordsLearned: 0
          };
          onLoginSuccess(userData);
          onClose();
        }, 500);
      }
    } catch (err) {
      playErrorSound();
      console.error(err);
      const msg = err.message || '';
      if (
        err.code === 'auth/user-not-found' || 
        err.code === 'auth/wrong-password' || 
        err.code === 'auth/invalid-credential' ||
        msg.includes('Invalid login credentials')
      ) {
        setError('Email hoặc mật khẩu không chính xác.');
      } else if (
        err.code === 'auth/email-already-in-use' ||
        msg.includes('already registered')
      ) {
        setError('Email này đã được đăng ký tài khoản.');
      } else if (msg.includes('Email not confirmed')) {
        setError('Email chưa được xác thực. Vui lòng kiểm tra hộp thư để kích hoạt tài khoản.');
      } else {
        setError(msg || 'Có lỗi xảy ra, vui lòng thử lại.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Trigger Genuine Google OAuth Login
  const handleGoogleLogin = async () => {
    if (!agreeTerms) {
      playErrorSound();
      setError('Vui lòng đọc và tích chọn đồng ý với Điều khoản sử dụng & Chính sách bảo mật trước khi tiếp tục.');
      return;
    }

    playClickSound();
    setLoading(true);
    setError('');

    try {
      if (!isSupabaseConfigured) {
        throw new Error('Supabase chưa được cấu hình. Vui lòng thiết lập biến môi trường VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY.');
      }
      localStorage.setItem('hanzigo_oauth_intended_role', selectedRole);
      await loginWithGoogle();
      // Browser automatically redirects to accounts.google.com consent screen
    } catch (err) {
      playErrorSound();
      console.warn('Google OAuth error:', err);
      const msg = err.message || '';
      if (
        msg.includes('provider is not enabled') ||
        msg.includes('Unsupported provider') ||
        msg.includes('validation_failed') ||
        err.status === 400
      ) {
        setError('Đăng nhập Google chưa được kích hoạt trên Supabase. Vui lòng vào Supabase Dashboard > Authentication > Providers > Google để cấu hình Client ID & Secret.');
      } else {
        setError('Không thể kết nối Google OAuth: ' + (msg || 'Vui lòng thử lại sau.'));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-[#F1E5D8] dark:border-[#2B3A4F] overflow-hidden"
      >
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-[#E85D3F] to-[#CB4529] p-6 text-white relative">
          <button 
            onClick={() => {
              playClickSound();
              onClose();
            }}
            aria-label="Đóng cửa sổ đăng nhập hoặc đăng ký"
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
          
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#E85D3F] font-black flex items-center justify-center font-['Noto_Serif_SC'] text-2xl shadow-md">
              汉
            </div>
            {isSupabaseConfigured && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/30 text-white border border-emerald-300/40">
                🟢 Supabase Connected
              </span>
            )}
          </div>

          <h3 id="auth-modal-title" className="text-xl font-bold">
            {mode === 'forgot'
              ? 'Khôi phục mật khẩu'
              : mode === 'login'
                ? 'Chào mừng bạn trở lại!'
                : 'Bắt đầu hành trình tiếng Trung'}
          </h3>
          <p className="text-xs text-white/80 mt-1">
            {mode === 'forgot'
              ? 'Nhập địa chỉ email để nhận liên kết đặt lại mật khẩu mới.'
              : mode === 'login' 
                ? 'Đăng nhập để đồng bộ tiến độ học tập và chuỗi ngày rực lửa.'
                : 'Tạo tài khoản miễn phí để đồng bộ tiến độ học tập trên mọi thiết bị.'}
          </p>
        </div>

        {/* Tab switch / Back button */}
        {mode === 'forgot' ? (
          <div className="flex items-center px-6 py-2.5 border-b border-[#F1E5D8] dark:border-[#2B3A4F] bg-[#FFF9F2] dark:bg-[#131B24]">
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setMode('login');
                setError('');
                setSuccessMsg('');
              }}
              className="flex items-center gap-1.5 text-xs font-bold text-[#E85D3F] hover:underline cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Quay lại Đăng nhập</span>
            </button>
          </div>
        ) : (
          <div className="flex border-b border-[#F1E5D8] dark:border-[#2B3A4F] text-sm font-semibold">
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setMode('login');
                setError('');
                setSuccessMsg('');
              }}
              className={`flex-1 py-3 text-center transition-colors ${
                mode === 'login' 
                  ? 'text-[#E85D3F] border-b-2 border-[#E85D3F] font-bold' 
                  : 'text-[#748092] hover:text-[#243447] dark:hover:text-white'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setMode('register');
                setError('');
                setSuccessMsg('');
              }}
              className={`flex-1 py-3 text-center transition-colors ${
                mode === 'register' 
                  ? 'text-[#E85D3F] border-b-2 border-[#E85D3F] font-bold' 
                  : 'text-[#748092] hover:text-[#243447] dark:hover:text-white'
              }`}
            >
              Đăng ký tài khoản
            </button>
          </div>
        )}

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div role="alert" aria-live="assertive" className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-xs">
                  <p>{error}</p>
                </div>
              )}

              {successMsg && (
                <div role="status" aria-live="polite" className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs space-y-2 animate-in fade-in">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <CheckCircle2 size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Đã gửi hướng dẫn khôi phục</span>
                  </div>
                  <p className="leading-relaxed">{successMsg}</p>
                  <p className="text-[11px] text-emerald-700/80 dark:text-emerald-300/80 leading-relaxed">
                    Vui lòng kiểm tra hộp thư đến (và thư mục Spam/Quảng cáo). Nhấp vào liên kết trong email để tiến hành đặt mật khẩu mới.
                  </p>
                </div>
              )}

              {mode === 'forgot' ? (
                <div className="space-y-4">
                  {!successMsg ? (
                    <>
                      <div>
                        <label htmlFor="auth-forgot-email" className="block text-xs font-bold text-[#243447] dark:text-white mb-1.5">
                          Địa chỉ Email tài khoản của bạn *
                        </label>
                        <div className="relative">
                          <Mail size={16} aria-hidden="true" className="absolute left-3.5 top-3 text-[#748092]" />
                          <input
                            id="auth-forgot-email"
                            name="forgotEmail"
                            type="email"
                            required
                            placeholder="example@gmail.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-white dark:bg-[#131B24] text-base sm:text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
                          />
                        </div>
                        <p className="text-[11px] text-[#748092] mt-1.5 leading-relaxed">
                          Chúng tôi sẽ gửi liên kết an toàn đến email này để bạn thiết lập lại mật khẩu mới.
                        </p>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#E85D3F] to-[#CB4529] hover:opacity-95 text-white font-bold text-sm shadow-md shadow-[#E85D3F]/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        {loading ? (
                          <span>Đang gửi liên kết...</span>
                        ) : (
                          <>
                            <span>Gửi liên kết khôi phục</span>
                            <ArrowRight size={16} />
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setMode('login');
                        setError('');
                        setSuccessMsg('');
                      }}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#E85D3F] to-[#CB4529] hover:opacity-95 text-white font-bold text-sm shadow-md shadow-[#E85D3F]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Quay lại Đăng nhập</span>
                      <ArrowRight size={16} />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setMode('login');
                      setError('');
                      setSuccessMsg('');
                    }}
                    className="w-full py-2 rounded-xl text-xs font-semibold text-[#748092] hover:text-[#243447] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    Hủy và quay lại
                  </button>
                </div>
              ) : (
                <>
                  {/* Tùy chọn chức vụ: Học sinh vs Giáo viên */}
                  <div>
                    <label className="block text-xs font-bold text-[#243447] dark:text-white mb-1.5">
                      Chức vụ ({mode === 'login' ? 'Đăng nhập với vai trò' : 'Đăng ký tài khoản'})
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound();
                          setSelectedRole('student');
                        }}
                        className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                          selectedRole === 'student'
                            ? 'bg-[#FFF5F2] dark:bg-[#2C1D1A] border-[#E85D3F] text-[#E85D3F] shadow-sm ring-1 ring-[#E85D3F]/30'
                            : 'bg-white dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#748092] hover:text-[#243447] dark:hover:text-white'
                        }`}
                      >
                        <User size={15} />
                        <span>Học sinh</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound();
                          setSelectedRole('teacher');
                        }}
                        className={`p-2.5 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                          selectedRole === 'teacher'
                            ? 'bg-[#FFF5F2] dark:bg-[#2C1D1A] border-[#E85D3F] text-[#E85D3F] shadow-sm ring-1 ring-[#E85D3F]/30'
                            : 'bg-white dark:bg-[#131B24] border-[#F1E5D8] dark:border-[#2B3A4F] text-[#748092] hover:text-[#243447] dark:hover:text-white'
                        }`}
                      >
                        <GraduationCap size={15} />
                        <span>Giáo viên</span>
                      </button>
                    </div>
                  </div>

                  {mode === 'register' && (
                    <div>
                      <label htmlFor="auth-name" className="block text-xs font-bold text-[#243447] dark:text-white mb-1.5">
                        Họ và tên của bạn
                      </label>
                      <div className="relative">
                        <User size={16} aria-hidden="true" className="absolute left-3.5 top-3 text-[#748092]" />
                        <input
                          id="auth-name"
                          name="fullName"
                          type="text"
                          placeholder="Ví dụ: Nguyễn Văn Minh"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-white dark:bg-[#131B24] text-base sm:text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="auth-email" className="block text-xs font-bold text-[#243447] dark:text-white mb-1.5">
                      Địa chỉ Email
                    </label>
                    <div className="relative">
                      <Mail size={16} aria-hidden="true" className="absolute left-3.5 top-3 text-[#748092]" />
                      <input
                        id="auth-email"
                        name="email"
                        type="email"
                        placeholder="example@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-white dark:bg-[#131B24] text-base sm:text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="auth-password" className="block text-xs font-bold text-[#243447] dark:text-white">
                        Mật khẩu
                      </label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => {
                            playClickSound();
                            setMode('forgot');
                            setError('');
                            setSuccessMsg('');
                          }}
                          className="text-[11px] font-semibold text-[#E85D3F] hover:underline cursor-pointer"
                        >
                          Quên mật khẩu?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock size={16} aria-hidden="true" className="absolute left-3.5 top-3 text-[#748092]" />
                      <input
                        id="auth-password"
                        name="password"
                        type="password"
                        placeholder="Tối thiểu 6 ký tự"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] bg-white dark:bg-[#131B24] text-base sm:text-sm text-[#243447] dark:text-white focus:outline-none focus:border-[#E85D3F]"
                      />
                    </div>
                  </div>

                  {mode === 'register' && (
                    <div className="pt-1">
                      <CustomCheckbox
                        id="register-agree-terms"
                        checked={agreeTerms}
                        isError={Boolean(error && !agreeTerms)}
                        onChange={(e) => {
                          playClickSound();
                          setAgreeTerms(e.target.checked);
                          if (error) setError('');
                        }}
                      >
                        <span className="text-[#243447] dark:text-gray-200">
                          Tôi đồng ý với{' '}
                          <a 
                            href="#terms" 
                            onClick={(e) => handleLegalNav('terms', e)}
                            className="text-[#E85D3F] font-bold hover:underline"
                          >
                            Điều khoản sử dụng
                          </a>
                          {' '}và{' '}
                          <a 
                            href="#privacy" 
                            onClick={(e) => handleLegalNav('privacy', e)}
                            className="text-[#E85D3F] font-bold hover:underline"
                          >
                            Chính sách bảo mật
                          </a>
                          {' '}<span className="text-rose-500 font-bold">*</span>
                        </span>
                      </CustomCheckbox>
                    </div>
                  )}

                  {mode === 'login' && (
                    <div className="pt-1">
                      <CustomCheckbox
                        id="login-agree-terms"
                        checked={agreeTerms}
                        isError={Boolean(error && !agreeTerms)}
                        onChange={(e) => {
                          playClickSound();
                          setAgreeTerms(e.target.checked);
                          if (error) setError('');
                        }}
                      >
                        <span className="text-[#243447] dark:text-gray-200">
                          Tôi đồng ý với{' '}
                          <a 
                            href="#terms" 
                            onClick={(e) => handleLegalNav('terms', e)}
                            className="text-[#E85D3F] font-bold hover:underline"
                          >
                            Điều khoản sử dụng
                          </a>
                          {' '}và{' '}
                          <a 
                            href="#privacy" 
                            onClick={(e) => handleLegalNav('privacy', e)}
                            className="text-[#E85D3F] font-bold hover:underline"
                          >
                            Chính sách bảo mật
                          </a>
                          {' '}<span className="text-rose-500 font-bold">*</span>
                        </span>
                      </CustomCheckbox>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#E85D3F] to-[#CB4529] hover:opacity-95 text-white font-bold text-sm shadow-md shadow-[#E85D3F]/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <span>Đang xử lý...</span>
                    ) : (
                      <>
                        <span>{mode === 'login' ? 'Đăng nhập ngay' : 'Hoàn tất đăng ký'}</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </>
              )}
            </form>

            {/* Social Options Footer */}
            {mode !== 'forgot' && (
              <div className="px-6 pb-6 text-center space-y-2.5">
                <div className="relative my-3">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#F1E5D8] dark:border-[#2B3A4F]" /></div>
                  <div className="relative flex justify-center text-xs"><span className="px-2 bg-white dark:bg-[#1E293B] text-[#748092]">Hoặc đăng nhập nhanh</span></div>
                </div>

                {googleClientId && isSupabaseConfigured && (
                  <div
                    ref={googleBtnRef}
                    className={gisReady ? 'w-full flex justify-center' : 'hidden'}
                  />
                )}

                {!gisReady && (
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full py-2.5 px-4 rounded-xl border border-[#F1E5D8] dark:border-[#2B3A4F] text-xs font-bold text-[#243447] dark:text-white hover:bg-[#FFF9F2] dark:hover:bg-[#131B24] transition-all flex items-center justify-center gap-2.5 shadow-sm group hover:border-[#4285F4] cursor-pointer"
                  >
                    <svg className="w-4 h-4 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                    </svg>
                    <span>Đăng nhập với tài khoản Google</span>
                  </button>
                )}
              </div>
            )}
      </div>
    </div>
  );
}
