import { useEffect,useState } from 'react';
import api from '../../services/api';

export default function SellerRestaurantSettings(){
  const [restaurants,setRestaurants]=useState([]);
  const [restaurantId,setRestaurantId]=useState('');
  const [restaurantName,setRestaurantName]=useState('');
  const [description,setDescription]=useState('');
  const [address,setAddress]=useState('');
  const [cuisine,setCuisine]=useState('');
  const [deliveryTime,setDeliveryTime]=useState('');
  const [image,setImage]=useState('');
  const [rating,setRating]=useState('');
  const [offer,setOffer]=useState(false);
  const [pureVeg,setPureVeg]=useState(false);

  const auth=JSON.parse(localStorage.getItem('auth')||'{}');
  const sellerId=Number(auth?.id);

  const loadRestaurants=async()=>{
    try{
      const res=await api.get(`/restaurants/seller/${sellerId}`);
      setRestaurants(res.data||[]);

      if(res.data?.length){
        selectRestaurant(res.data[0]);
      }
    }catch(error){
      console.error('Restaurant loading failed',error);
    }
  };

  useEffect(()=>{
    if(sellerId){
      loadRestaurants();
    }
  },[sellerId]);

  const selectRestaurant=(r)=>{
    setRestaurantId(r.id);
    setRestaurantName(r.name||'');
    setCuisine(r.cuisine||'');
    setAddress(r.address||'');
    setDeliveryTime(r.deliveryTime||'');
    setImage(r.image||'');
    setRating(r.rating||'');
    setOffer(r.offer||false);
    setPureVeg(r.pureVeg||false);
  };

  const submit=async(event)=>{
    event.preventDefault();

    const restaurant={
      name:restaurantName,
      cuisine,
      address,
      deliveryTime,
      image,
      rating:rating?Number(rating):null,
      offer,
      pureVeg,
      seller:{
        id:sellerId
      }
    };

    try{
      await api.put(
          `/restaurants/${restaurantId}`,
          restaurant
      );

      alert('Restaurant updated');
      loadRestaurants();

    }catch(error){
      console.error('Restaurant save failed',error);
      alert('Failed to save restaurant');
    }
  };

  return(
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
            Restaurant settings
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-100">
            Update restaurant profile
          </h2>
        </div>

        <form className="grid gap-6" onSubmit={submit}>

          <label className="space-y-2 text-sm text-slate-300">
            Select Restaurant
            <select
                value={restaurantId}
                onChange={e=>{
                  const r=restaurants.find(
                      x=>x.id===Number(e.target.value)
                  );
                  if(r) selectRestaurant(r);
                }}
                className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3"
            >
              {restaurants.map(r=>(
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Name
            <input
                value={restaurantName}
                onChange={e=>setRestaurantName(e.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Cuisine
            <input
                value={cuisine}
                onChange={e=>setCuisine(e.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Address
            <input
                value={address}
                onChange={e=>setAddress(e.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Delivery Time
            <input
                value={deliveryTime}
                onChange={e=>setDeliveryTime(e.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Image URL
            <input
                value={image}
                onChange={e=>setImage(e.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Rating
            <input
                type="number"
                step="0.1"
                value={rating}
                onChange={e=>setRating(e.target.value)}
                className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3"
            />
          </label>

          <label className="text-slate-300">
            <input
                type="checkbox"
                checked={offer}
                onChange={e=>setOffer(e.target.checked)}
            />
            Offer
          </label>

          <label className="text-slate-300">
            <input
                type="checkbox"
                checked={pureVeg}
                onChange={e=>setPureVeg(e.target.checked)}
            />
            Pure Veg
          </label>

          <button className="rounded-3xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-4 font-semibold">
            Save restaurant
          </button>

        </form>
      </div>
  );
}