import React, { useEffect, useState } from 'react';
import { Product } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { productsApi } from '../../services/mockApi';
import { Button } from '../../app/components/ui/button';
import { Badge } from '../../app/components/ui/badge';
import { Card, CardContent } from '../../app/components/ui/card';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface ProductDetailsProps {
  productId: string;
  onBack: () => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ productId, onBack }) => {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await productsApi.getProductById(productId);
        setProduct(data);
      } catch (error) {
        toast.error('Failed to load product');
      }
    };
    loadProduct();
  }, [productId]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error(t('loginRequired'));
      return;
    }

    try {
      await addToCart(productId, quantity);
      toast.success(t('addedToCart'));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add to cart');
    }
  };

  if (!product) {
    return <div className="container mx-auto px-4 py-8">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button onClick={onBack} variant="ghost" className="mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="aspect-square rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center gap-2 mb-4">
              <Badge className={product.inStock ? 'bg-green-600' : 'bg-red-600'}>
                {product.inStock ? t('inStock') : t('outOfStock')}
              </Badge>
              <Badge variant="outline">{product.category}</Badge>
            </div>
          </div>

          <div className="text-4xl font-bold text-pink-600">
            ${product.price}
          </div>

          <Card>
            <CardContent className="p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t('scent')}:</span>
                <span className="font-semibold">{product.scent}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">{t('size')}:</span>
                <span className="font-semibold">{product.size}</span>
              </div>
            </CardContent>
          </Card>

          <div>
            <h3 className="font-semibold mb-2">{t('description')}</h3>
            <p className="text-gray-600 dark:text-gray-400">{product.description}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                -
              </button>
              <span className="px-6 py-2 border-x">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                +
              </button>
            </div>

            <Button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 bg-pink-600 hover:bg-pink-700"
              size="lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {t('addToCart')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};