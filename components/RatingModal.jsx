'use client'

import { Star, XIcon } from 'lucide-react';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '@clerk/nextjs';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { addRating } from '@/lib/features/rating/ratingSlice';

const RatingModal = ({ ratingModal, setRatingModal }) => {
  const { getToken } = useAuth();
  const dispatch = useDispatch();

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmit = async () => {
    if (rating <= 0 || rating > 5) {
      throw new Error("Please select a rating");
    }
    if (review.length < 5) {
      throw new Error("Write a short review (min 5 chars)");
    }

    const token = await getToken();
    if (!token) throw new Error("Unauthorized. Please log in.");

    const { data } = await axios.post(
      '/api/rating',
      {
        productId: ratingModal.productId,
        orderId: ratingModal.orderId,
        rating,
        review,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    dispatch(addRating(data.rating));
    setRatingModal(null);
    return data.message;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96 relative">
        <button
          onClick={() => setRatingModal(null)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          <XIcon size={20} />
        </button>
        <h2 className="text-xl font-medium text-slate-600 mb-4">Rate Product</h2>

        {/* Stars */}
        <div className="flex items-center justify-center mb-4">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              className={`size-8 cursor-pointer ${
                rating > i ? 'text-green-400 fill-current' : 'text-gray-300'
              }`}
              onClick={() => setRating(i + 1)}
            />
          ))}
        </div>

        {/* Review textarea */}
        <textarea
          className="w-full p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Write your review (min 5 chars)"
          rows="4"
          value={review}
          onChange={(e) => setReview(e.target.value)}
        ></textarea>

        {/* Submit button */}
        <button
          onClick={() =>
            toast.promise(handleSubmit(), {
              loading: 'Submitting...',
              success: (msg) => msg || 'Submitted successfully',
              error: (err) => err.message || 'Failed to submit',
            })
          }
          className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
        >
          Submit Rating
        </button>
      </div>
    </div>
  );
};

export default RatingModal;
