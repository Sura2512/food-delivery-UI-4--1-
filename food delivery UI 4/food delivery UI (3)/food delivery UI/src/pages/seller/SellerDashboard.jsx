import { useEffect,useState } from 'react';
import api from '../../services/api';

export default function SellerDashboard(){
  const [orders,setOrders]=useState([]);
  const [foods,setFoods]=useState([]);

  const auth=JSON.parse(localStorage.getItem('auth')||'{}');
  const sellerId=Number(auth?.id);

  useEffect(()=>{
    if(sellerId){
      loadData();
    }
  },[sellerId]);

  const loadData=async()=>{
    try{
      const ordersRes=await api.get('/orders');
      const foodsRes=await api.get(`/foods/seller/${sellerId}`);

      setOrders(
          Array.isArray(ordersRes.data)
              ? ordersRes.data
              : []
      );

      setFoods(
          Array.isArray(foodsRes.data)
              ? foodsRes.data
              : []
      );

    }catch(error){
      console.error('Dashboard loading failed',error);
      setOrders([]);
      setFoods([]);
    }
  };

  const totalOrders=orders.length;

  const pending=orders.filter(
      order=>order.status==='PLACED'||order.status==='PENDING'
  ).length;

  const delivered=orders.filter(
      order=>order.status==='DELIVERED'
  ).length;

  const revenue=orders.reduce(
      (sum,order)=>sum+(order.totalPrice||0),
      0
  );

  const metrics=[
    {
      title:'Total Orders',
      value:totalOrders
    },
    {
      title:'Revenue',
      value:`₹${revenue}`
    },
    {
      title:'Pending Orders',
      value:pending
    },
    {
      title:'Delivered',
      value:delivered
    },
    {
      title:'Available Items',
      value:foods.length
    }
  ];
  return(
      <div className="space-y-8">
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">

          {metrics.map(item=>(
              <div
                  key={item.title}
                  className="rounded-[2rem] border border-slate-800 bg-slate-950 p-6"
              >
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
                  {item.title}
                </p>

                <h2 className="mt-4 text-4xl font-semibold text-white">
                  {item.value}
                </h2>
              </div>
          ))}
        </section>
        <section className="rounded-[2rem] border border-slate-800 bg-slate-950 p-8">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Recent Orders
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-white">
            Latest bookings
          </h2>
          <div className="mt-6 space-y-4">
            {orders.slice(0,5).map(order=>(
                <div
                    key={order.id}
                    className="rounded-3xl bg-slate-900 p-5"
                >
                  <div className="flex justify-between">
                    <div>
                      <p className="text-slate-400">
                        {order.customerName}
                      </p>
                      <h3 className="text-xl text-white">
                        Order #{order.id}
                      </h3>
                    </div>
                    <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-white">
                  {order.status}
                </span>
                  </div>
                  <p className="mt-3 text-slate-400">
                    Total ₹{order.totalPrice}
                  </p>
                </div>
            ))}
            {orders.length===0&&(
                <p className="text-slate-400">
                  No orders yet
                </p>
            )}
          </div>
        </section>
      </div>
  );
}