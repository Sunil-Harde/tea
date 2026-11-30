'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Sparkles, RefreshCw, MessageSquare } from 'lucide-react';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (otp: string) => void;
  onComplete?: (otp: string) => void;
  onResend?: () => void;
  channel?: 'SMS' | 'WHATSAPP';
  demoOtp?: string;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  value,
  onChange,
  onComplete,
  onResend,
  channel = 'SMS',
  demoOtp = '123456',
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [timer, setTimer] = useState(45);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else {
      setCanResend(true);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    const currentOtpArray = value.split('');
    currentOtpArray[index] = val.slice(-1); // Only take latest char

    const newOtp = currentOtpArray.join('').slice(0, length);
    onChange(newOtp);

    // Auto focus next input
    if (val && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newOtp.length === length && onComplete) {
      onComplete(newOtp);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, length);
    if (pasteData) {
      onChange(pasteData);
      inputRefs.current[Math.min(pasteData.length, length - 1)]?.focus();
      if (pasteData.length === length && onComplete) {
        onComplete(pasteData);
      }
    }
  };

  const handleResendClick = () => {
    if (!canResend) return;
    setTimer(45);
    setCanResend(false);
    if (onResend) onResend();
  };

  const handleAutofillDemo = () => {
    onChange(demoOtp);
    if (onComplete) onComplete(demoOtp);
  };

  return (
    <div className="space-y-4">
      {/* 6-digit inputs */}
      <div className="flex justify-between gap-2 sm:gap-3" onPaste={handlePaste}>
        {Array.from({ length }).map((_, idx) => (
          <input
            key={idx}
            ref={(el) => {
              inputRefs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[idx] || ''}
            onChange={(e) => handleChange(e, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className="w-11 h-13 sm:w-12 sm:h-14 text-center text-xl font-bold rounded-xl border-2 border-gray-200 bg-white text-tea-dark focus:border-tea-gold focus:ring-2 focus:ring-tea-gold/30 focus:outline-none transition-all shadow-sm"
          />
        ))}
      </div>

      {/* Resend & Demo OTP Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs pt-1">
        <div>
          {canResend ? (
            <button
              type="button"
              onClick={handleResendClick}
              className="text-tea-forest font-semibold hover:underline flex items-center space-x-1"
            >
              <RefreshCw size={13} />
              <span>Resend {channel} OTP</span>
            </button>
          ) : (
            <span className="text-gray-400">
              Resend code in <strong className="text-tea-dark">{timer}s</strong>
            </span>
          )}
        </div>

        {/* Demo Fast Fill Button */}
        <button
          type="button"
          onClick={handleAutofillDemo}
          className="text-tea-gold font-bold hover:underline flex items-center space-x-1 bg-tea-mint/60 px-2.5 py-1 rounded-full border border-tea-sage/20"
        >
          <Sparkles size={12} className="text-tea-amber" />
          <span>Use Demo Code ({demoOtp})</span>
        </button>
      </div>
    </div>
  );
};
