import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, CheckCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { courses } from '../mock-data';
import { useAuth } from '../contexts/AuthContext';

export function Checkout() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<'credit-card' | 'momo' | 'vnpay'>('credit-card');
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);

  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    navigate('/courses');
    return null;
  }

  const subtotal = course.discountPrice || course.price;
  const discount = course.discountPrice ? course.price - course.discountPrice : 0;
  const total = subtotal;

  const formattedSubtotal = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(subtotal);

  const formattedDiscount = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(discount);

  const formattedTotal = new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(total);

  const handlePayment = async () => {
    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessing(false);
    setCompleted(true);
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <Card className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
          <p className="text-gray-600 mb-6">
            You have successfully enrolled in <strong>{course.title}</strong>
          </p>
          <div className="space-y-3">
            <Button variant="primary" size="lg" fullWidth onClick={() => navigate(`/learn/${course.slug}`)}>
              Start Learning
            </Button>
            <Button variant="ghost" size="lg" fullWidth onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Method</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="credit-card"
                    checked={paymentMethod === 'credit-card'}
                    onChange={() => setPaymentMethod('credit-card')}
                    className="w-4 h-4 text-blue-600"
                  />
                  <CreditCard className="text-gray-600" size={24} />
                  <span className="font-medium">Credit / Debit Card</span>
                </label>
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="momo"
                    checked={paymentMethod === 'momo'}
                    onChange={() => setPaymentMethod('momo')}
                    className="w-4 h-4 text-blue-600"
                  />
                  <Wallet className="text-gray-600" size={24} />
                  <span className="font-medium">Momo Wallet</span>
                </label>
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="vnpay"
                    checked={paymentMethod === 'vnpay'}
                    onChange={() => setPaymentMethod('vnpay')}
                    className="w-4 h-4 text-blue-600"
                  />
                  <Wallet className="text-gray-600" size={24} />
                  <span className="font-medium">VNPay</span>
                </label>
              </div>
            </Card>

            {paymentMethod === 'credit-card' && (
              <Card>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Card Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>

          <div>
            <Card className="sticky top-20">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <img src={course.thumbnail} alt={course.title} className="w-20 h-20 object-cover rounded" />
                  <div>
                    <h3 className="font-medium text-gray-900 text-sm line-clamp-2">{course.title}</h3>
                    <p className="text-sm text-gray-500">{course.instructor.name}</p>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900">{formattedSubtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Discount</span>
                      <span className="text-green-600">-{formattedDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span>{formattedTotal}</span>
                  </div>
                </div>

                <Button variant="primary" size="lg" fullWidth onClick={handlePayment} disabled={processing}>
                  {processing ? 'Processing...' : 'Complete Payment'}
                </Button>

                <p className="text-xs text-gray-500 text-center">
                  By completing your purchase, you agree to our Terms of Service
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
