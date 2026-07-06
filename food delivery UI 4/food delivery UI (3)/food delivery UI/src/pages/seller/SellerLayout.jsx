import { Outlet } from 'react-router-dom';
import SellerSidebar from '../../components/seller/SellerSidebar';
import SellerNavbar from '../../components/seller/SellerNavbar';

export default function SellerLayout() {
  return (
    <div className="seller-layout flex min-h-screen bg-slate-950 text-slate-100">
      <SellerSidebar />
      <main className="flex-1 p-6 md:p-8">
        <SellerNavbar />
        <div className="mt-6 space-y-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
