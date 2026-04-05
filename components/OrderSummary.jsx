'use client';
import { PlusIcon, SquarePenIcon, XIcon } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';
import React, { useState } from 'react';
import AddressModal from './AddressModal';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { Protect, useAuth, useUser } from '@clerk/nextjs';
import axios from 'axios';

const OrderSummary = ({ totalPrice, items }) => {
  const { user } = useUser();
  const { getToken } = useAuth();

  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₦'; // ✅ Default NGN for Paystack
  const addressList = useSelector(state => state.address.list);

  const paymentMethod = 'PAYSTACK';
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [coupon, setCoupon] = useState(null);
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // ✅ Apply coupon
  const handleCouponCode = async (event) => {
    event.preventDefault();
    if (!user) return toast.error('Please login to proceed');

    setIsApplyingCoupon(true);
    try {
      const token = await getToken();
      const { data } = await axios.post(
        '/api/coupon',
        { code: couponCodeInput },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCoupon(data.coupon);
      toast.success('Coupon Applied');
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  // ✅ Place Order
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    try {
      if (!user) return toast.error('Please login to place an order');
      if (!selectedAddress) return toast.error('Please select an address');

      setIsPlacingOrder(true);
      const token = await getToken();

      const orderData = {
        addressId: selectedAddress.id,
        items,
        paymentMethod,
        couponCode: coupon ? coupon.code : null,
      };

      const { data } = await axios.post('/api/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Redirect to Paystack payment page
      window.location.href = data.authorization_url;
    } catch (error) {
      toast.error(error?.response?.data?.error || error.message);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  // ✅ Calculate totals
  const discountAmount = coupon ? (coupon.discount / 100) * totalPrice : 0;
  const shippingFee = 5; // Default shipping fee
  const finalTotal = totalPrice + shippingFee - discountAmount;

  return (
    <div className='w-full max-w-lg lg:max-w-[340px] bg-slate-50/30 border border-slate-200 text-slate-500 text-sm rounded-xl p-7'>
      <h2 className='text-xl font-medium text-slate-600'>Payment Summary</h2>

      {/* Address Section */}
      <div className='my-4 py-4 border-y border-slate-200 text-slate-400'>
        <p>Address</p>
        {selectedAddress ? (
          <div className='flex gap-2 items-center'>
            <p>
              {selectedAddress.name}, {selectedAddress.city}, {selectedAddress.state}, {selectedAddress.zip}
            </p>
            <SquarePenIcon onClick={() => setSelectedAddress(null)} className='cursor-pointer' size={18} />
          </div>
        ) : (
          <div>
            {addressList.length > 0 && (
              <select
                className='border border-slate-400 p-2 w-full my-3 outline-none rounded'
                onChange={(e) => setSelectedAddress(addressList[e.target.value])}
              >
                <option value="">Select Address</option>
                {addressList.map((address, index) => (
                  <option key={index} value={index}>
                    {address.name}, {address.city}, {address.state}, {address.zip}
                  </option>
                ))}
              </select>
            )}
            <button
              className='flex items-center gap-1 text-slate-600 mt-1'
              onClick={() => setShowAddressModal(true)}
            >
              Add Address <PlusIcon size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Subtotal / Shipping / Coupon */}
      <div className='pb-4 border-b border-slate-200'>
        <div className='flex justify-between'>
          <div className='flex flex-col gap-1 text-slate-400'>
            <p>Subtotal:</p>
            <p>Shipping:</p>
            {coupon && <p>Coupon:</p>}
          </div>
          <div className='flex flex-col gap-1 font-medium text-right'>
            <p>{currency}{totalPrice.toLocaleString()}</p>
            <p><Protect plan={'plus'} fallback={`${currency}${shippingFee}`}>Free</Protect></p>
            {coupon && <p>-{currency}{discountAmount.toFixed(2)}</p>}
          </div>
        </div>

        {/* Coupon Form */}
        {!coupon ? (
          <form onSubmit={handleCouponCode} className='flex justify-center gap-3 mt-3'>
            <input
              onChange={(e) => setCouponCodeInput(e.target.value)}
              value={couponCodeInput}
              type="text"
              placeholder='Coupon Code'
              className='border border-slate-400 p-1.5 rounded w-full outline-none'
              disabled={isApplyingCoupon}
            />
            <button 
              type="submit"
              disabled={isApplyingCoupon}
              className='bg-slate-600 text-white px-3 rounded hover:bg-slate-800 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 min-w-[80px] justify-center'>
              {isApplyingCoupon ? <LoadingSpinner size="sm" /> : 'Apply'}
            </button>
          </form>
        ) : (
          <div className='w-full flex items-center justify-center gap-2 text-xs mt-2'>
            <p>Code: <span className='font-semibold ml-1'>{coupon.code.toUpperCase()}</span></p>
            <p>{coupon.description}</p>
            <XIcon size={18} onClick={() => setCoupon(null)} className='hover:text-red-700 transition cursor-pointer' />
          </div>
        )}
      </div>

      {/* Total */}
      <div className='flex justify-between py-4'>
        <p>Total:</p>
        <p className='font-medium text-right'>
          <Protect plan={'plus'} fallback={`${currency}${finalTotal.toFixed(2)}`}>
            {currency}{finalTotal.toFixed(2)}
          </Protect>
        </p>
      </div>

      {/* Place Order */}
      <button
        onClick={handlePlaceOrder}
        disabled={isPlacingOrder}
        className='w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
      >
        {isPlacingOrder ? (
          <>
            <LoadingSpinner size="sm" />
            <span>Processing...</span>
          </>
        ) : (
          'Place Order'
        )}
      </button>

      {showAddressModal && <AddressModal setShowAddressModal={setShowAddressModal} />}
    </div>
  );
};

export default OrderSummary;

