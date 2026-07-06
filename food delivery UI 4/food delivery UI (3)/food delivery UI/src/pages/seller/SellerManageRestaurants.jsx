import { useEffect,useState } from 'react';
import api from '../../services/api';

export default function SellerManageRestaurants(){
  const [restaurants,setRestaurants]=useState([]);
  const [showForm,setShowForm]=useState(false);
  const [name,setName]=useState('');
  const [cuisine,setCuisine]=useState('');
  const [address,setAddress]=useState('');
  const [deliveryTime,setDeliveryTime]=useState('');
  const [image,setImage]=useState('');
  const [rating,setRating]=useState('');
  const [offer,setOffer]=useState(false);
  const [pureVeg,setPureVeg]=useState(false);

  const auth=JSON.parse(localStorage.getItem("auth")||"{}");
  const sellerId=auth.id;

  const loadRestaurants=async()=>{
    try{
      const res=await api.get(`/restaurants/seller/${sellerId}`);
      setRestaurants(res.data||[]);
    }catch(err){
      console.error("Restaurant loading failed",err);
    }
  };

  useEffect(()=>{
    if(sellerId){
      loadRestaurants();
    }
  },[]);

  const addRestaurant=async(e)=>{
    e.preventDefault();

    const restaurant={
      name,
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
      await api.post("/restaurants",restaurant);
      alert("Restaurant added");

      setName('');
      setCuisine('');
      setAddress('');
      setDeliveryTime('');
      setImage('');
      setRating('');
      setOffer(false);
      setPureVeg(false);
      setShowForm(false);

      loadRestaurants();
    }catch(err){
      console.error("Restaurant creation failed",err);
      alert("Failed to add restaurant");
    }
  };

  const removeRestaurant=async(id)=>{
    if(!window.confirm("Delete restaurant?")) return;

    try{
      await api.delete(`/restaurants/${id}`);
      loadRestaurants();
    }catch(err){
      console.error(err);
    }
  };

  return(
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300">
              Restaurants
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-100">
              Manage your restaurants
            </h2>
          </div>
          <button
              onClick={()=>setShowForm(!showForm)}
              className="rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg"
          >
            {showForm?"Close":"Add Restaurant"}
          </button>
        </div>

        {showForm&&(
            <form
                onSubmit={addRestaurant}
                className="mb-10 grid gap-5 rounded-3xl border border-slate-800 bg-slate-900 p-6"
            >
              <input
                  placeholder="Restaurant name"
                  value={name}
                  onChange={e=>setName(e.target.value)}
                  className="rounded-2xl bg-slate-800 px-4 py-3"
              />
              <input
                  placeholder="Cuisine"
                  value={cuisine}
                  onChange={e=>setCuisine(e.target.value)}
                  className="rounded-2xl bg-slate-800 px-4 py-3"
              />
              <input
                  placeholder="Address"
                  value={address}
                  onChange={e=>setAddress(e.target.value)}
                  className="rounded-2xl bg-slate-800 px-4 py-3"
              />
              <input
                  placeholder="Delivery time"
                  value={deliveryTime}
                  onChange={e=>setDeliveryTime(e.target.value)}
                  className="rounded-2xl bg-slate-800 px-4 py-3"
              />
              <input
                  placeholder="Image URL"
                  value={image}
                  onChange={e=>setImage(e.target.value)}
                  className="rounded-2xl bg-slate-800 px-4 py-3"
              />
              <input
                  placeholder="Rating"
                  type="number"
                  step="0.1"
                  value={rating}
                  onChange={e=>setRating(e.target.value)}
                  className="rounded-2xl bg-slate-800 px-4 py-3"
              />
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
              <button className="rounded-2xl bg-orange-500 px-6 py-3 font-semibold text-white">
                Save Restaurant
              </button>
            </form>
        )}

        <div className="space-y-5">
          {restaurants.map(restaurant=>(
              <div
                  key={restaurant.id}
                  className="rounded-3xl border border-slate-800 bg-slate-900 p-6"
              >
                <div className="flex items-center justify-between gap-5">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {restaurant.name}
                    </h3>
                    <p className="text-slate-400">
                      {restaurant.cuisine}
                    </p>
                    <p className="text-slate-500">
                      {restaurant.address}
                    </p>
                    <p className="text-orange-300">
                      ⭐ {restaurant.rating||"No rating"}
                    </p>
                  </div>
                  <button
                      onClick={()=>removeRestaurant(restaurant.id)}
                      className="rounded-2xl bg-red-500 px-5 py-3 text-sm font-semibold text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
          ))}
          {restaurants.length===0&&(
              <p className="text-slate-400">
                No restaurant found
              </p>
          )}
        </div>
      </div>
  );
}