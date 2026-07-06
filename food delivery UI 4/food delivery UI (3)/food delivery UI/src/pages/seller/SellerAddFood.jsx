import {useEffect,useState} from 'react';
import api from '../../services/api';

const categories=['Pizza','Burgers','Asian','Desserts','Drinks'];

export default function SellerAddFood(){
  const [name,setName]=useState('');
  const [price,setPrice]=useState('');
  const [category,setCategory]=useState(categories[0]);
  const [description,setDescription]=useState('');
  const [imageUrl,setImageUrl]=useState('');
  const [restaurants,setRestaurants]=useState([]);
  const [restaurantId,setRestaurantId]=useState('');

  const auth=JSON.parse(localStorage.getItem('auth')||'{}');
  const sellerId=Number(auth?.id);

  useEffect(()=>{
    const loadRestaurants=async()=>{
      try{
        const res=await api.get(`/restaurants/seller/${sellerId}`);
        setRestaurants(res.data||[]);

        if(res.data?.length){
          setRestaurantId(res.data[0].id);
        }
      }catch(error){
        console.error('Restaurant loading failed',error);
      }
    };

    if(sellerId){
      loadRestaurants();
    }
  },[sellerId]);

  const submit=async(e)=>{
    e.preventDefault();

    if(!restaurantId){
      alert('Create restaurant first');
      return;
    }

    try{
      const food={
        name,
        description,
        price:Number(price),
        category,
        imageUrl
      };

      await api.post(`/foods/${restaurantId}`,food);

      alert('Food saved');

      setName('');
      setPrice('');
      setDescription('');
      setImageUrl('');
      setCategory(categories[0]);

    }catch(error){
      console.error(error);
      alert('Failed saving food');
    }
  };

  return(
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-soft">

        <h2 className="text-3xl text-white mb-8">
          Add new food item
        </h2>

        <form onSubmit={submit} className="grid gap-6">

          <select
              value={restaurantId}
              onChange={e=>setRestaurantId(e.target.value)}
              className="rounded-xl bg-slate-900 px-4 py-3 text-white"
          >
            {restaurants.map(r=>(
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
            ))}
          </select>


          <input
              placeholder="Food name"
              value={name}
              onChange={e=>setName(e.target.value)}
              className="rounded-xl bg-slate-900 px-4 py-3 text-white"
          />


          <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={e=>setPrice(e.target.value)}
              className="rounded-xl bg-slate-900 px-4 py-3 text-white"
          />


          <select
              value={category}
              onChange={e=>setCategory(e.target.value)}
              className="rounded-xl bg-slate-900 px-4 py-3 text-white"
          >
            {categories.map(c=>(
                <option key={c}>
                  {c}
                </option>
            ))}
          </select>


          <textarea
              placeholder="Description"
              value={description}
              onChange={e=>setDescription(e.target.value)}
              className="rounded-xl bg-slate-900 px-4 py-3 text-white"
          />


          <input
              placeholder="Image URL"
              value={imageUrl}
              onChange={e=>setImageUrl(e.target.value)}
              className="rounded-xl bg-slate-900 px-4 py-3 text-white"
          />


          {imageUrl&&(
              <img
                  src={imageUrl}
                  alt="preview"
                  className="h-40 rounded-xl object-cover"
              />
          )}


          <button className="rounded-xl bg-orange-500 px-6 py-4 font-bold">
            Save food
          </button>

        </form>

      </div>
  );
}