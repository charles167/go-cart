'use client'
import Banner from "@/components/Banner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "@/lib/features/product/productSlice";
import { useAuth, useUser } from "@clerk/nextjs";
import { fetchCart, uploadCart } from "@/lib/features/cart/cartSlice";
import { fetchAddress } from "@/lib/features/address/addressSlice";
import { fetchUserRatings } from "@/lib/features/rating/ratingSlice";

export default function PublicLayout({ children }) {
  const dispatch = useDispatch();

  const { user } = useUser();
  const { getToken } = useAuth();

  const { cartItems } = useSelector((state) => state.cart);

  // ✅ Fetch products on first load
  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);

  // ✅ Fetch cart & address when user is available
  useEffect(() => {
    const loadUserData = async () => {
      if (user) {
        const token = await getToken(); // 🔑 Must call getToken() to get actual token
        if (token) {
          dispatch(fetchCart({ token }));
          dispatch(fetchAddress({ token }));
          dispatch(fetchUserRatings ({token}))
        }
      }
    };
    loadUserData();
  }, [user, getToken, dispatch]);

  // ✅ Upload cart when items change
  useEffect(() => {
    const syncCart = async () => {
      if (user) {
        const token = await getToken();
        if (token) {
          dispatch(uploadCart({ token }));
        }
      }
    };
    syncCart();
  }, [cartItems, user, getToken, dispatch]);

  return (
    <>
      <Banner />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
