import { useCallback,useEffect,useMemo,useState } from 'react';
import api from '../../services/api';

const statuses=[
  'PLACED',
  'CONFIRMED',
  'PREPARING',
  'OUT_FOR_DELIVERY',
  'DELIVERED'
];

export default function SellerOrders(){

  const [orders,setOrders]=useState([]);
  const [statusFilter,setStatusFilter]=useState('All');
  const [loading,setLoading]=useState(true);

  const auth=JSON.parse(localStorage.getItem('auth')||'{}');
  const sellerId=Number(auth?.id);

  const loadOrders=useCallback(async()=>{

    try{

      setLoading(true);

      const response=await api.get(
          `/orders/seller/${sellerId}`
      );

      setOrders(
          Array.isArray(response.data)
              ? response.data
              : []
      );

    }catch(error){

      console.error(
          'Failed to load seller orders',
          error
      );

      setOrders([]);

    }finally{

      setLoading(false);

    }

  },[sellerId]);


  useEffect(()=>{

    if(sellerId){
      void loadOrders();
    }

  },[sellerId,loadOrders]);


  const updateStatus=async(orderId,status)=>{

    try{

      await api.put(
          `/orders/${orderId}/status?status=${status}`
      );

      await loadOrders();

    }catch(error){

      console.error(
          'Failed to update status',
          error
      );

    }

  };


  const filtered=useMemo(()=>{

    return orders.filter(
        order =>
            statusFilter==='All' ||
            order.status===statusFilter
    );

  },[orders,statusFilter]);


  return(

      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8">

        <h2 className="mb-6 text-3xl font-semibold text-white">
          Seller Orders
        </h2>

        <select
            value={statusFilter}
            onChange={(e)=>setStatusFilter(e.target.value)}
            className="mb-6 rounded p-2 text-black"
        >

          <option value="All">
            All
          </option>

          {statuses.map(status=>(

              <option
                  key={status}
                  value={status}
              >
                {status}
              </option>

          ))}

        </select>


        {loading?

            <p className="text-white">
              Loading orders...
            </p>

            :

            filtered.length===0?

                <p className="text-slate-400">
                  No orders found.
                </p>

                :

                <div className="space-y-4">

                  {filtered.map(order=>(

                      <div
                          key={order.id}
                          className="rounded-xl border border-slate-700 p-5 text-white"
                      >

                        <h3 className="text-xl font-semibold">
                          Order #{order.id}
                        </h3>

                        <p>
                          Customer:
                          {order.customerName||'N/A'}
                        </p>

                        <p>
                          Total:
                          ₹{order.totalPrice||0}
                        </p>

                        <p>
                          Address:
                          {order.deliveryAddress||'N/A'}
                        </p>

                        <p>
                          Payment:
                          {order.paymentMethod||'N/A'}
                        </p>

                        <p>
                          Status:
                          {order.status}
                        </p>


                        <div className="mt-4 flex flex-wrap gap-2">

                          {statuses.map(status=>(

                              <button
                                  key={status}
                                  onClick={()=>updateStatus(order.id,status)}
                                  className="rounded border px-3 py-2 hover:bg-slate-800"
                              >
                                {status}
                              </button>

                          ))}

                        </div>

                      </div>

                  ))}

                </div>
        }
      </div>
  );
}