import React from 'react';
import { Product } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../app/components/ui/button';
import { Card, CardContent, CardFooter } from '../../app/components/ui/card';
import { Badge } from '../../app/components/ui/badge';
import { ShoppingCart, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onViewDetails: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error(t('loginRequired'));
      return;
    }

    try {
      await addToCart(product.id);
      toast.success(t('addedToCart'));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add to cart');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="h-full flex flex-col overflow-hidden group">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
          />
          {product.inStock ? (
            <Badge className="absolute top-2 right-2 bg-green-600">{t('inStock')}</Badge>
          ) : (
            <Badge className="absolute top-2 right-2 bg-red-600">{t('outOfStock')}</Badge>
          )}
        </div>
        
        <CardContent className="flex-1 p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-pink-600">${product.price}</span>
            <span className="text-sm text-gray-500">{product.size}</span>
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0 flex gap-2">
          <Button
            onClick={() => onViewDetails(product.id)}
            variant="outline"
            className="flex-1"
          >
            <Eye className="w-4 h-4 mr-2" />
            {t('viewDetails')}
          </Button>
          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex-1 bg-pink-600 hover:bg-pink-700"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {t('addToCart')}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};