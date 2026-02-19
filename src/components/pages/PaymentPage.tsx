import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../app/components/ui/card';
import { CreditCard, CheckCircle2 } from 'lucide-react';

interface PaymentPageProps {
  onComplete: () => void;
}

export const PaymentPage: React.FC<PaymentPageProps> = ({ onComplete }) => {
  const { t } = useLanguage();
  const [isPaying, setIsPaying] = React.useState(false);
  const [paymentComplete, setPaymentComplete] = React.useState(false);

  const handlePayment = () => {
    setIsPaying(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsPaying(false);
      setPaymentComplete(true);
      
      // Redirect after success
      setTimeout(() => {
        onComplete();
      }, 2000);
    }, 2000);
  };

  if (paymentComplete) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="p-8">
            <CheckCircle2 className="w-16 h-16 mx-auto mb-4 text-green-600" />
            <h2 className="text-2xl font-bold mb-4">Payment Successful!</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Your order has been confirmed. Thank you for shopping with us!
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-6 h-6" />
              Payment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-950 dark:to-purple-950 p-6 rounded-lg text-center">
              <p className="text-lg font-semibold mb-2">Mock Payment Gateway</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                This is a demonstration. No real payment will be processed.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <span className="font-medium">Payment Method</span>
                <span className="text-gray-600">Credit Card</span>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <span className="font-medium">Status</span>
                <span className="text-green-600">Ready</span>
              </div>
            </div>

            <Button
              onClick={handlePayment}
              disabled={isPaying}
              className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700"
              size="lg"
            >
              {isPaying ? 'Processing Payment...' : 'Complete Payment'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};