import StoreLayout from "@/components/store/StoreLayout";

import { SignedIn,SignedOut,SignIn  } from "@clerk/nextjs";

export const metadata = {
    title: "OTASHOP - Seller Dashboard",
    description: "OTASHOP - Manage your store, products, and orders",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
        <SignedIn>
               <StoreLayout>
                {children}
            </StoreLayout>

        </SignedIn>

        <SignedOut>
            <div className="min-h-screen flex items-center justify-center "> 
                <SignIn fallbackRedirectUrl="/store" routing="hash" />

            </div>
        </SignedOut>
         
        </>
    );
}
