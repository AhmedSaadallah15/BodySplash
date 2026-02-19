import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card, CardContent } from '../../app/components/ui/card';
import { Sparkles, Heart, Shield, Truck } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-pink-600" />,
      title: 'Premium Quality',
      description: 'High-quality fragrances crafted with care and attention to detail.',
    },
    {
      icon: <Heart className="w-8 h-8 text-purple-600" />,
      title: 'Made with Love',
      description: 'Each scent is carefully formulated to bring joy to your day.',
    },
    {
      icon: <Shield className="w-8 h-8 text-teal-600" />,
      title: 'Safe Ingredients',
      description: 'We use only safe, skin-friendly ingredients in all our products.',
    },
    {
      icon: <Truck className="w-8 h-8 text-orange-600" />,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping to get your favorites to you faster.',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
          {t('aboutTitle')}
        </h1>
        <p className="text-xl text-center text-gray-600 dark:text-gray-400 mb-16">
          {t('aboutDescription')}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-pink-100 via-purple-100 to-teal-100 dark:from-pink-950 dark:via-purple-950 dark:to-teal-950 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            To empower everyone to feel confident and beautiful through the power of fragrance.
            We believe that the right scent can transform your day and boost your confidence.
          </p>
        </div>
      </div>
    </div>
  );
};