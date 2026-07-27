export type NimiqCurrency = 'NIM' | 'USDT' | 'BTC';

export interface NimiqPaymentOptions {
  recipient: string;
  amount: number;
  currency: NimiqCurrency;
  label?: string;
  message?: string;
  paymentOptions?: Record<string, unknown>;
}

export interface NimiqPaymentResult {
  success: boolean;
  transactionHash?: string;
  currency?: NimiqCurrency;
  amount?: number;
  recipient?: string;
  error?: string;
  isMock?: boolean;
}

export interface NimiqPayProvider {
  pay: (options: NimiqPaymentOptions) => Promise<NimiqPaymentResult>;
  init?: () => Promise<void>;
  isAvailable?: () => boolean;
}

declare global {
  interface Window {
    nimiq?: {
      pay?: (options: NimiqPaymentOptions) => Promise<NimiqPaymentResult>;
      isAvailable?: boolean;
    };
    nimiqPay?: NimiqPayProvider;
  }
}

export {};
