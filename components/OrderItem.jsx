'use client'
import Image from "next/image";
import { DotIcon } from "lucide-react";
import { useSelector } from "react-redux";
import Rating from "./Rating";
import { useState } from "react";
import RatingModal from "./RatingModal";

const OrderItem = ({ order, mobile = false }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$';
    const [ratingModal, setRatingModal] = useState(null);

    const { ratings } = useSelector(state => state.rating);

    // Mobile card view
    if (mobile) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-6">
                {order.orderItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-4 mb-4 pb-4 border-b border-slate-100 last:border-0 last:mb-0 last:pb-0">
                        <div className="w-20 h-20 bg-slate-100 flex items-center justify-center rounded-lg flex-shrink-0">
                            <Image
                                className="h-16 w-auto"
                                src={item.product.images[0]}
                                alt="product_img"
                                width={60}
                                height={60}
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-slate-700 text-base mb-1 truncate">{item.product.name}</p>
                            <p className="text-sm text-slate-500 mb-1">{currency}{item.price} × {item.quantity}</p>
                            <p className="text-xs text-slate-400 mb-2">{new Date(order.createdAt).toDateString()}</p>
                            <div>
                                {ratings.find(rating => order.id === rating.orderId && item.product.id === rating.productId)
                                    ? <Rating value={ratings.find(rating => order.id === rating.orderId && item.product.id === rating.productId).rating} />
                                    : <button 
                                        onClick={() => setRatingModal({ orderId: order.id, productId: item.product.id })} 
                                        className={`text-xs text-purple-600 hover:text-purple-700 font-medium ${order.status !== "DELIVERED" && 'hidden'}`}>
                                        Rate Product
                                    </button>
                                }
                            </div>
                        </div>
                    </div>
                ))}
                
                <div className="mt-4 pt-4 border-t border-slate-200 space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-500">Total:</span>
                        <span className="text-lg font-bold text-slate-700">{currency}{order.total}</span>
                    </div>
                    
                    <div className="text-sm text-slate-600">
                        <p className="font-medium mb-1">Delivery Address:</p>
                        <p>{order.address.name}, {order.address.street}</p>
                        <p>{order.address.city}, {order.address.state}, {order.address.zip}</p>
                        <p>{order.address.country} • {order.address.phone}</p>
                    </div>
                    
                    <div className="flex justify-center">
                        <div
                            className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold ${
                                order.status === 'PROCESSING'
                                    ? 'text-yellow-700 bg-yellow-100'
                                    : order.status === 'DELIVERED'
                                        ? 'text-green-700 bg-green-100'
                                        : order.status === 'SHIPPED'
                                            ? 'text-blue-700 bg-blue-100'
                                            : 'text-slate-700 bg-slate-100'
                            }`}
                        >
                            <DotIcon size={16} />
                            {order.status.replace(/_/g, ' ')}
                        </div>
                    </div>
                </div>
                
                {ratingModal && <RatingModal ratingModal={ratingModal} setRatingModal={setRatingModal} />}
            </div>
        );
    }

    // Desktop table row view
    return (
        <>
            <tr className="text-sm">
                <td className="text-left">
                    <div className="flex flex-col gap-6">
                        {order.orderItems.map((item, index) => (
                            <div key={index} className="flex items-center gap-4">
                                <div className="w-20 aspect-square bg-slate-100 flex items-center justify-center rounded-md">
                                    <Image
                                        className="h-14 w-auto"
                                        src={item.product.images[0]}
                                        alt="product_img"
                                        width={50}
                                        height={50}
                                    />
                                </div>
                                <div className="flex flex-col justify-center text-sm">
                                    <p className="font-medium text-slate-600 text-base">{item.product.name}</p>
                                    <p>{currency}{item.price} Qty : {item.quantity} </p>
                                    <p className="mb-1">{new Date(order.createdAt).toDateString()}</p>
                                    <div>
                                        {ratings.find(rating => order.id === rating.orderId && item.product.id === rating.productId)
                                            ? <Rating value={ratings.find(rating => order.id === rating.orderId && item.product.id === rating.productId).rating} />
                                            : <button onClick={() => setRatingModal({ orderId: order.id, productId: item.product.id })} className={`text-purple-600 hover:text-purple-700 font-medium transition ${order.status !== "DELIVERED" && 'hidden'}`}>Rate Product</button>
                                        }</div>
                                    {ratingModal && <RatingModal ratingModal={ratingModal} setRatingModal={setRatingModal} />}
                                </div>
                            </div>
                        ))}
                    </div>
                </td>

                <td className="text-center">{currency}{order.total}</td>

                <td className="text-left">
                    <p>{order.address.name}, {order.address.street},</p>
                    <p>{order.address.city}, {order.address.state}, {order.address.zip}, {order.address.country},</p>
                    <p>{order.address.phone}</p>
                </td>

                <td className="text-left space-y-2 text-sm">
                    <div
                        className={`flex items-center justify-center gap-1 rounded-full p-1 px-3 ${
                            order.status === 'PROCESSING'
                                ? 'text-yellow-700 bg-yellow-100'
                                : order.status === 'DELIVERED'
                                    ? 'text-green-700 bg-green-100'
                                    : order.status === 'SHIPPED'
                                        ? 'text-blue-700 bg-blue-100'
                                        : 'text-slate-700 bg-slate-100'
                        }`}
                    >
                        <DotIcon size={10} className="scale-250" />
                        {order.status.replace(/_/g, ' ')}
                    </div>
                </td>
            </tr>
            <tr>
                <td colSpan={4}>
                    <div className="border-b border-slate-200 w-full my-4" />
                </td>
            </tr>
        </>
    )
}

export default OrderItem