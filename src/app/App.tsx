import React, { useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from './components/ui/sonner';
import { AuthProvider } from '../contexts/AuthContext';
import { CartProvider } from '../contexts/CartContext';
import { LanguageProvider } from '../contexts/LanguageContext';
import { Navbar } from '../components/layout/Navbar';
import { HomePage } from '../components/pages/HomePage';
import { AboutPage } from '../components/pages/AboutPage';
import { ContactPage } from '../components/pages/ContactPage';
import { CartPage } from '../components/pages/CartPage';
import { CheckoutPage } from '../components/pages/CheckoutPage';
import { PaymentPage } from '../components/pages/PaymentPage';
import { ProductDetails } from '../components/products/ProductDetails';
import { LoginForm } from '../components/auth/LoginForm';
import { RegisterForm } from '../components/auth/RegisterForm';
import { ForgetPasswordForm } from '../components/auth/ForgetPasswordForm';
import { ResetPasswordForm } from '../components/auth/ResetPasswordForm';

type Page = 
  | 'home' 
  | 'about' 
  | 'contact' 
  | 'cart' 
  | 'checkout' 
  | 'payment'
  | 'login' 
  | 'register' 
  | 'forget-password' 
  | 'reset-password'
  | 'product-details';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [resetEmail, setResetEmail] = useState<string>('');

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product-details');
  };

  const handleForgetPasswordSuccess = (email: string) => {
    setResetEmail(email);
    setCurrentPage('reset-password');
  };

  const handleResetPasswordSuccess = () => {
    setCurrentPage('login');
  };

  const handleLoginSuccess = () => {
    setCurrentPage('home');
  };

  const handleCheckoutSuccess = () => {
    setCurrentPage('payment');
  };

  const handlePaymentComplete = () => {
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onViewProduct={handleViewProduct} />;
      
      case 'about':
        return <AboutPage />;
      
      case 'contact':
        return <ContactPage />;
      
      case 'cart':
        return (
          <CartPage
            onCheckout={() => handleNavigate('checkout')}
            onLogin={() => handleNavigate('login')}
            onContinueShopping={() => handleNavigate('home')}
          />
        );
      
      case 'checkout':
        return (
          <CheckoutPage
            onSuccess={handleCheckoutSuccess}
            onBack={() => handleNavigate('cart')}
          />
        );
      
      case 'payment':
        return <PaymentPage onComplete={handlePaymentComplete} />;
      
      case 'product-details':
        return selectedProductId ? (
          <ProductDetails
            productId={selectedProductId}
            onBack={() => handleNavigate('home')}
          />
        ) : null;
      
      case 'login':
        return (
          <div className="container mx-auto px-4 py-16">
            <LoginForm
              onSuccess={handleLoginSuccess}
              onSwitchToRegister={() => handleNavigate('register')}
              onForgetPassword={() => handleNavigate('forget-password')}
            />
          </div>
        );
      
      case 'register':
        return (
          <div className="container mx-auto px-4 py-16">
            <RegisterForm
              onSuccess={handleLoginSuccess}
              onSwitchToLogin={() => handleNavigate('login')}
            />
          </div>
        );
      
      case 'forget-password':
        return (
          <div className="container mx-auto px-4 py-16">
            <ForgetPasswordForm
              onSuccess={handleForgetPasswordSuccess}
              onBack={() => handleNavigate('login')}
            />
          </div>
        );
      
      case 'reset-password':
        return (
          <div className="container mx-auto px-4 py-16">
            <ResetPasswordForm
              email={resetEmail}
              onSuccess={handleResetPasswordSuccess}
              onBack={() => handleNavigate('forget-password')}
            />
          </div>
        );
      
      default:
        return <HomePage onViewProduct={handleViewProduct} />;
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <LanguageProvider>
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col bg-background">
              <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
              <main className="flex-1">
                {renderPage()}
              </main>
              <footer className="border-t py-8 mt-16">
                <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
                  <p className="mb-2">© 2026 FOR BODY. All rights reserved.</p>
                  <p className="text-sm">
                    Premium body splash fragrances for every moment
                  </p>
                </div>
              </footer>
            </div>
            <Toaster position="top-right" />
          </CartProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
