import { useEffect,useMemo,useState } from 'react';
import api from '../../services/api';

export default function SellerManageFood(){
  const [foods,setFoods]=useState([]);
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('All');

  const auth=JSON.parse(localStorage.getItem('auth')||'{}');
  const sellerId=Number(auth?.id);

  const loadFoods=async()=>{
    try{
      const response=await api.get(`/foods/seller/${sellerId}`);
      setFoods(response.data||[]);
    }catch(error){
      console.error('Failed to load foods',error);
      setFoods([]);
    }
  };

  useEffect(()=>{
    if(sellerId){
      loadFoods();
    }
  },[sellerId]);

  const deleteFood=async(id)=>{
    const confirmDelete=window.confirm('Delete this food item?');
    if(!confirmDelete)return;

    try{
      await api.delete(`/foods/${id}`);
      loadFoods();
    }catch(error){
      console.error('Failed to delete food',error);
    }
  };

  const filtered=useMemo(()=>{
    return foods.filter(item=>{
      const matchesQuery=item?.name?.toLowerCase().includes(query.toLowerCase());
      const matchesCategory=category==='All'||item?.category===category;

      return matchesQuery&&matchesCategory;
    });
  },[foods,query,category]);

  const categories=[
    'All',
    ...new Set(
        foods
            .map(f=>f?.category)
            .filter(Boolean)
    )
  ];

  return(
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft backdrop-blur-xl">

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
              Food inventory
            </p>

            <h2 className="mt-2 text-3xl font-semibold text-slate-100">
              Manage menu items
            </h2>

            <p className="text-slate-500">
              Seller ID: {sellerId}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
                type="search"
                placeholder="Search food items"
                value={query}
                onChange={e=>setQuery(e.target.value)}
                className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100"
            />

            <select
                value={category}
                onChange={e=>setCategory(e.target.value)}
                className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100"
            >
              {categories.map(cat=>
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
              )}
            </select>

          </div>

        </div>

        <div className="mb-4 text-slate-400">
          Foods Found: {filtered.length}
        </div>


        <div className="overflow-x-auto rounded-[2rem] border border-slate-800 bg-slate-900/80">

          <table className="min-w-full text-sm text-slate-200">

            <thead className="bg-slate-950 text-slate-400">

            <tr>
              <th className="px-6 py-4">Food</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Restaurant</th>
              <th className="px-6 py-4">Actions</th>
            </tr>

            </thead>

            <tbody>
            {filtered.map(item=>(
                <tr key={item.id} className="border-t border-slate-800">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                          src={item.imageUrl||'https://via.placeholder.com/80'}
                          className="h-14 w-14 rounded-3xl object-cover"
                      />
                      <div>

                        <div className="font-semibold">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          ID: {item.id}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {item.category}
                  </td>
                  <td className="px-6 py-4">
                    ₹{item.price}
                  </td>
                  <td className="px-6 py-4">
                    {item.restaurant?.name||'N/A'}
                    <div className="text-xs text-slate-500">
                      Restaurant ID: {item.restaurant?.id||'N/A'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button
                        onClick={()=>deleteFood(item.id)}
                        className="rounded-3xl bg-rose-500 px-4 py-2 text-xs text-black"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
            ))}
            {filtered.length===0&&(

                <tr>
                  <td
                      colSpan="5"
                      className="px-6 py-8 text-center text-slate-400"
                  >
                    No food items found
                  </td>
                </tr>
            )}
            </tbody>
          </table>
        </div>
      </div>
  );
}