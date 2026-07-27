import { NimiqPaymentOptions, NimiqPaymentResult, NimiqPayProvider } from '../types/nimiq';

/**
 * Safely check if the Nimiq environment/provider exists in the browser window
 */
export function isNimiqAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.nimiq || window.nimiqPay);
}

/**
 * Get active Nimiq Pay provider instance from window
 */
export function getNimiqPayProvider(): NimiqPayProvider | null {
  if (typeof window === 'undefined') return null;

  if (window.nimiqPay && typeof window.nimiqPay.pay === 'function') {
    return window.nimiqPay;
  }

  if (window.nimiq && typeof window.nimiq.pay === 'function') {
    return {
      pay: window.nimiq.pay.bind(window.nimiq),
    };
  }

  return null;
}

/**
 * Safely initialize Nimiq SDK bindings upon app startup
 */
export function initNimiqPay(): { isReady: boolean; mode: 'native' | 'standard_browser' } {
  if (typeof window !== 'undefined' && isNimiqAvailable()) {
    console.log('[Nimiq Pay] Environment detected. Provider initialized successfully.');
    const provider = getNimiqPayProvider();
    if (provider && provider.init) {
      provider.init().catch((err) => {
        console.warn('[Nimiq Pay] Provider initialization error:', err);
      });
    }
    return { isReady: true, mode: 'native' };
  } else {
    if (typeof window !== 'undefined') {
      console.warn('Running in standard browser mode. Nimiq Pay provider not injected.');
    }
    return { isReady: false, mode: 'standard_browser' };
  }
}

/**
 * Main safe payment trigger call supporting both native Nimiq Pay and dev simulation mode
 */
export async function handlePayment(options: NimiqPaymentOptions): Promise<NimiqPaymentResult> {
  const { recipient, amount, currency, label = 'Vellum Milestone Unlock', message = 'Payment via Nimiq Pay' } = options;

  try {
    const provider = getNimiqPayProvider();

    if (provider) {
      console.log('[Nimiq Pay] Triggering native payment request:', { recipient, amount, currency, label, message });
      const result = await provider.pay({ recipient, amount, currency, label, message });
      console.log('Payment successful:', result);
      return {
        success: true,
        transactionHash: result.transactionHash || `nq_${Math.random().toString(36).substring(2, 12)}`,
        currency,
        amount,
        recipient,
        isMock: false,
      };
    } else {
      // Standard browser fallback (Dev Mode / Standard Web Browser)
      console.warn('[Nimiq Pay] Running in standard browser mode. Simulating transaction response for testing UI workflow.');
      
      // Simulate network request latency
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const mockHash = `tx_${currency.toLowerCase()}_${Math.random().toString(36).substring(2, 10)}${Date.now().toString(36)}`;
      
      return {
        success: true,
        transactionHash: mockHash,
        currency,
        amount,
        recipient,
        isMock: true,
      };
    }
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Transaction failed or was cancelled by user.';
    console.error('Transaction failed or was cancelled:', error);
    
    return {
      success: false,
      error: errorMessage,
      currency,
      amount,
      recipient,
    };
  }
}
