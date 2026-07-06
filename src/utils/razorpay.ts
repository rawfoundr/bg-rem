/**
 * Utility to load Razorpay Checkout SDK and open the checkout form.
 */

export const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    // Check if script is already loaded
    if (document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]')) {
      resolve(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

interface RazorpayCheckoutOptions {
  amountInRupees: number;
  email?: string;
  contact?: string;
  onSuccess: (paymentId: string) => void;
  onDismiss?: () => void;
}

export const openRazorpayCheckout = async ({
  amountInRupees,
  email = '',
  contact = '',
  onSuccess,
  onDismiss
}: RazorpayCheckoutOptions): Promise<void> => {
  const isLoaded = await loadRazorpayScript();
  
  if (!isLoaded) {
    alert('Failed to load Razorpay SDK. Please check your internet connection and try again.');
    return;
  }

  const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_placeholderkey';
  const companyName = import.meta.env.VITE_COMPANY_NAME || 'BG Rem';

  // Razorpay amount is in paise (1 INR = 100 Paise)
  const amountInPaise = Math.round(amountInRupees * 100);

  const options = {
    key: keyId,
    amount: amountInPaise,
    currency: 'INR',
    name: companyName,
    description: `Upgrade to Pro Plan - Monthly Subscription`,
    image: '/Logo.png',
    handler: function (response: { razorpay_payment_id: string }) {
      if (response && response.razorpay_payment_id) {
        onSuccess(response.razorpay_payment_id);
      } else {
        alert('Payment processed, but no payment reference was returned.');
      }
    },
    prefill: {
      name: '',
      email: email,
      contact: contact
    },
    theme: {
      color: '#ffffff' // Clean glass theme highlight
    },
    modal: {
      ondismiss: function () {
        if (onDismiss) {
          onDismiss();
        }
      }
    }
  };

  const RazorpayConstructor = (window as any).Razorpay;
  if (RazorpayConstructor) {
    const rzp = new RazorpayConstructor(options);
    rzp.open();
  } else {
    alert('Razorpay SDK could not be initialized. Please reload the page.');
  }
};
