'use client';

import React, { useState, useEffect } from 'react';
import { NimiqCurrency, NimiqPaymentResult } from '@/types/nimiq';
import { handlePayment, isNimiqAvailable, initNimiqPay } from '@/lib/nimiqPay';
import {
  Coins,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Loader2,
  X,
  ExternalLink,
  ShieldCheck,
  Smartphone,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface NimiqPayModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultItemName?: string;
  defaultAmount?: number;
  recipientAddress?: string;
}

export default function NimiqPayModal({
  isOpen,
  onClose,
  defaultItemName = 'Historical Milestone Access',
  defaultAmount = 5,
  recipientAddress = 'NQ42 1234 5678 90AB CDEF GHIJ KLMN OPQR'
}: NimiqPayModalProps) {
  const [currency, setCurrency] = useState<NimiqCurrency>('USDT');
  const [amount, setAmount] = useState<number>(defaultAmount);
  const [isNativeAvailable, setIsNativeAvailable] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [paymentResult, setPaymentResult] = useState<NimiqPaymentResult | null>(null);

  useEffect(() => {
    const { isReady } = initNimiqPay();
    setIsNativeAvailable(isReady || isNimiqAvailable());
  }, []);

  useEffect(() => {
    if (isOpen) {
      setPaymentResult(null);
      setIsProcessing(false);
      setAmount(defaultAmount);
    }
  }, [isOpen, defaultAmount]);

  if (!isOpen) return null;

  const onExecutePayment = async () => {
    setIsProcessing(true);
    setPaymentResult(null);

    const result = await handlePayment({
      recipient: recipientAddress,
      amount,
      currency,
      label: `Vellum: ${defaultItemName}`,
      message: `Support historical curation on Vellum via ${currency}`,
    });

    setIsProcessing(false);
    setPaymentResult(result);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md transition-all">
      <div className="relative w-full max-w-lg bg-[#121216] border border-amber-500/20 rounded-2xl shadow-2xl shadow-amber-500/10 overflow-hidden text-zinc-100 animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-[#18181F]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Coins className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Nimiq Pay Integration</h3>
              <p className="text-[11px] text-zinc-400">Vellum Digital Token Settlement</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Standard Browser Mode Notice / Banner */}
        {!isNativeAvailable && (
          <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-3 flex items-start space-x-3 text-xs text-amber-300">
            <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <span className="font-semibold">Standard Browser Mode Detected: </span>
              Nimiq Pay provider not injected. Open in the <strong>Nimiq Pay App</strong> for native web3 payments. Standard browser simulation is active for UI evaluation.
            </div>
          </div>
        )}

        <div className="p-6 space-y-5">
          {/* Payment Status Views */}
          {paymentResult ? (
            <div className="space-y-4 text-center py-2">
              {paymentResult.success ? (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-emerald-400">Payment Successful!</h4>
                    <p className="text-xs text-zinc-300 mt-1">
                      Processed {paymentResult.amount} {paymentResult.currency} for {defaultItemName}.
                    </p>
                  </div>

                  <div className="bg-zinc-900/90 rounded-xl p-3.5 border border-zinc-800 text-left text-xs font-mono space-y-1.5 text-zinc-400">
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="text-emerald-400 font-semibold">CONFIRMED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Mode:</span>
                      <span className="text-zinc-200">
                        {paymentResult.isMock ? 'Standard Browser Dev Simulation' : 'Native Nimiq Pay SDK'}
                      </span>
                    </div>
                    <div className="flex justify-between truncate">
                      <span>Tx Hash:</span>
                      <span className="text-amber-400 truncate ml-2 font-mono">{paymentResult.transactionHash}</span>
                    </div>
                  </div>

                  <button
                    onClick={onClose}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition shadow-lg shadow-emerald-600/20"
                  >
                    Done & Return to Vellum
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 flex items-center justify-center mx-auto">
                    <XCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-red-400">Transaction Failed / Cancelled</h4>
                    <p className="text-xs text-zinc-400 mt-1">{paymentResult.error}</p>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={onExecutePayment}
                      className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-semibold text-xs transition"
                    >
                      Try Again
                    </button>
                    <button
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium text-xs transition"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Item Details */}
              <div className="bg-zinc-900/80 rounded-xl p-4 border border-zinc-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-uppercase tracking-wider text-amber-400 uppercase font-semibold">
                    Historical Event / Micro-Supporter
                  </span>
                  <h4 className="text-sm font-semibold text-white mt-0.5">{defaultItemName}</h4>
                </div>
                <div className="text-right">
                  <span className="text-xs text-zinc-400 block">Recipient</span>
                  <span className="text-[11px] font-mono text-zinc-300">Nimiq Ecosystem</span>
                </div>
              </div>

              {/* Currency Selector (USDT vs NIM) */}
              <div>
                <label className="text-xs text-zinc-400 font-medium block mb-2">Select Currency Flow:</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCurrency('USDT')}
                    className={`flex items-center justify-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition ${
                      currency === 'USDT'
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-md shadow-emerald-500/10'
                        : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>USDT (Tether Nimiq)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrency('NIM')}
                    className={`flex items-center justify-center space-x-2 p-3 rounded-xl border text-xs font-semibold transition ${
                      currency === 'NIM'
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400 shadow-md shadow-amber-500/10'
                        : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>NIM (Native Token)</span>
                  </button>
                </div>
              </div>

              {/* Preset Amounts */}
              <div>
                <label className="text-xs text-zinc-400 font-medium block mb-2">Payment Amount ({currency}):</label>
                <div className="grid grid-cols-3 gap-2">
                  {[5, 15, 50].map((val) => (
                    <button
                      key={val}
                      onClick={() => setAmount(val)}
                      className={`py-2 rounded-lg border text-xs font-medium transition ${
                        amount === val
                          ? 'bg-amber-500 text-black font-bold border-amber-400'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      {val} {currency}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={onExecutePayment}
                disabled={isProcessing}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold text-xs tracking-wide uppercase flex items-center justify-center space-x-2 transition shadow-lg shadow-amber-500/20 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-black" />
                    <span>Connecting Nimiq Provider...</span>
                  </>
                ) : (
                  <>
                    <span>Pay {amount} {currency} via Nimiq SDK</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-zinc-800 bg-[#0E0E12] flex items-center justify-between text-[11px] text-zinc-500">
          <div className="flex items-center space-x-1">
            <Smartphone className="w-3.5 h-3.5 text-amber-400" />
            <span>Nimiq Pay App Supported</span>
          </div>
          <span>Vellum Mobile-First Engine</span>
        </div>
      </div>
    </div>
  );
}
