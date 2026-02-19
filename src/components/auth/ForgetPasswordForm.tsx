import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { validateEmail } from '../../utils/validation';
import { authApi } from '../../services/mockApi';
import { Button } from '../../app/components/ui/button';
import { Input } from '../../app/components/ui/input';
import { Label } from '../../app/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../app/components/ui/card';
import { Mail, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface ForgetPasswordFormProps {
  onSuccess?: (email: string) => void;
  onBack?: () => void;
}

export const ForgetPasswordForm: React.FC<ForgetPasswordFormProps> = ({ onSuccess, onBack }) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }
    
    setError('');
    setIsLoading(true);
    
    try {
      const response = await authApi.forgetPassword(email);
      toast.success(response.message);
      onSuccess?.(email);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send reset code');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>{t('forgetPassword')}</CardTitle>
        <CardDescription>Enter your email to receive a reset code</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">{t('email')}</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
              />
            </div>
            {error && (
              <div className="flex items-center gap-1 text-sm text-red-500">
                <AlertCircle className="h-3 w-3" />
                <span>{error}</span>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            {onBack && (
              <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                Back
              </Button>
            )}
            <Button type="submit" className="flex-1 bg-orange-600 hover:bg-orange-700" disabled={isLoading}>
              {isLoading ? 'Sending...' : t('sendCode')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};