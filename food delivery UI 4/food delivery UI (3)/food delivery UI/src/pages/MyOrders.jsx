import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ChevronRight, Star, Download, Phone, MapPin, ShoppingBag, RefreshCw } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const statusConfig = {
    'PENDING': { label: 'Order Pending', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400', icon: '⏳' },
    'CONFIRMED': { label: 'Order Confirmed', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400', icon: '✅' },
    'PREPARING': { label: 'Preparing', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400', icon: '🍳' },
    'PACKED': { label: 'Packed', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400', icon: '📦' },
    'OUT_FOR_DELIVERY': { label: 'Out For Delivery', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400', icon: '🛵' },
    'DELIVERED': { label: 'Delivered', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400', icon: '✅' },
    'CANCELLED': { label: 'Cancelled', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: '❌' }
};

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('active');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const navigate = useNavigate();
    const { addItem } = useCart();
    const { user } = useAuth();

    useEffect(() => {
        if (user?.id) {
            fetchOrders();
        }
    }, [user?.id]);

    const fetchOrders = async () => {
        try {
            if (activeTab === 'active') {
                const res = await api.get(`/orders/active?userId=${user?.id}`);
                setOrders(res.data);
            } else {
                const res = await api.get(`/orders/history?userId=${user?.id}`);
                setOrders(res.data);
            }
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleReorder = async (order) => {
        if (!order?.restaurantName || !order?.items?.length) return;

        let restaurantId = null;
        try {
            const res = await api.get(`/restaurants`);
            const restaurant = res.data.find(r => r.name === order.restaurantName);
            restaurantId = restaurant?.id;
        } catch (e) {
            console.error(e);
        }

        order.items.forEach(item => {
            for (let i = 0; i < item.quantity; i++) {
                addItem({
                    id: item.foodItemId || Date.now() + Math.random(),
                    name: item.foodName,
                    price: item.price,
                    image: '',
                    restaurant: {
                        id: restaurantId,
                        name: order.restaurantName
                    }
                });
            }
        });
        setToastMessage('Items added to cart successfully!');
        setTimeout(() => setToastMessage(''), 3000);
        navigate('/cart');
    };

    const openOrderDetails = (order) => {
        setSelectedOrder(order);
        setIsModalOpen(true);
    };

    const cancelOrder = async (orderId) => {
        try {
            await api.put(`/orders/cancel/${orderId}?userId=${user?.id}`);
            setToastMessage('Order cancelled successfully!');
            fetchOrders();
            setIsModalOpen(false);
            setTimeout(() => setToastMessage(''), 3000);
        } catch (error) {
            console.error('Failed to cancel order:', error);
            setToastMessage('Failed to cancel order');
            setTimeout(() => setToastMessage(''), 3000);
        }
    };

    const filteredOrders = useMemo(() => {
        let filtered = orders;
        if (selectedFilter !== 'all') {
            filtered = orders.filter(order => order.orderStatus === selectedFilter);
        }
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(order =>
                (order.orderId?.toString() || '').includes(query) ||
                (order.restaurantName?.toLowerCase() || '').includes(query) ||
                (order.items?.some(item => item.foodName?.toLowerCase().includes(query)))
            );
        }
        return filtered;
    }, [orders, selectedFilter, searchQuery]);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 pt-24">
            <AnimatePresence>
                {toastMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed top-32 right-4 bg-brand-orange text-white px-6 py-3 rounded-2xl shadow-2xl z-50"
                    >
                        {toastMessage}
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">
                    My Orders
                </h1>

                <div className="flex items-center gap-4 flex-1 max-w-md">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={20} />
                        <input
                            type="text"
                            placeholder="Search by Order ID, Restaurant, or Food"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl text-slate-900 dark:text-white"
                        />
                    </div>
                    <div className="relative">
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="flex items-center gap-2 bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border px-4 py-3 rounded-2xl text-slate-700 dark:text-slate-300"
                        >
                            <Filter size={20} />
                            <span className="hidden md:inline">Filter</span>
                        </button>
                        <AnimatePresence>
                            {isFilterOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute right-0 top-full mt-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl shadow-2xl z-50 min-w-[150px]"
                                >
                                    {['all', 'PENDING', 'CONFIRMED', 'PREPARING', 'PACKED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'].map(filter => (
                                        <button
                                            key={filter}
                                            onClick={() => {
                                                setSelectedFilter(filter);
                                                setIsFilterOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 ${selectedFilter === filter ? 'text-brand-orange font-bold' : ''}`}
                                        >
                                            {filter === 'all' ? 'All Orders' : statusConfig[filter]?.label || filter}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <div className="flex bg-slate-50 dark:bg-dark-card p-2 rounded-3xl mb-8 inline-flex gap-2 max-w-md mx-auto md:mx-0">
                <button
                    onClick={() => {
                        setActiveTab('active');
                        fetchOrders();
                    }}
                    className={`flex-1 py-3 px-6 rounded-2xl font-bold transition-all duration-300 ${activeTab === 'active'
                        ? 'bg-gradient-to-r from-brand-orange to-brand-orange-light text-white shadow-lg'
                        : 'text-slate-600 dark:text-slate-400'}`}
                >
                    Active Orders
                </button>
                <button
                    onClick={() => {
                        setActiveTab('history');
                        fetchOrders();
                    }}
                    className={`flex-1 py-3 px-6 rounded-2xl font-bold transition-all duration-300 ${activeTab === 'history'
                        ? 'bg-gradient-to-r from-brand-orange to-brand-orange-light text-white shadow-lg'
                        : 'text-slate-600 dark:text-slate-400'}`}
                >
                    Order History
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="bg-white dark:bg-dark-card rounded-3xl p-6 border border-slate-200 dark:border-dark-border">
                            <div className="h-40 bg-slate-200 dark:bg-slate-700 rounded-2xl mb-4"></div>
                            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-lg mb-3"></div>
                            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-lg mb-3"></div>
                        </div>
                    ))}
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="text-center py-20">
                    <div className="text-8xl mb-6">🍽️</div>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
                        No Orders Yet
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-md mx-auto">
                        You haven't placed any orders yet. Start exploring delicious food now.
                    </p>
                    <Link
                        to="/"
                        className="bg-gradient-to-r from-brand-orange to-brand-orange-light text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl"
                    >
                        Browse Restaurants
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredOrders.map(order => (
                        <motion.div
                            key={order.orderId}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -8 }}
                            transition={{ duration: 0.4 }}
                            className="bg-white dark:bg-dark-card rounded-3xl border border-slate-200 dark:border-dark-border overflow-hidden cursor-pointer"
                            onClick={() => openOrderDetails(order)}
                        >
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex gap-4">
                                        <div className="w-20 h-20 bg-gradient-to-br from-brand-orange to-brand-orange-light rounded-2xl flex items-center justify-center text-3xl text-white">
                                            🍽️
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-slate-900 dark:text-white">
                                                {order.restaurantName}
                                            </h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                                Order {order.orderNumber} • {new Date(order.createdAt).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={`px-3 py-1.5 rounded-xl text-xs font-bold ${statusConfig[order.orderStatus]?.color}`}>
                                        {statusConfig[order.orderStatus]?.icon} {statusConfig[order.orderStatus]?.label}
                                    </div>
                                </div>

                                <div className="space-y-2 mb-4">
                                    {order.items?.slice(0, 3).map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between">
                                            <span className="text-sm text-slate-700 dark:text-slate-300">
                                                {item.quantity}x {item.foodName}
                                            </span>
                                            <span className="text-sm font-bold text-slate-900 dark:text-white">
                                                ₹{item.totalPrice}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-4 border-t border-slate-200 dark:border-dark-border flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-xs font-bold text-slate-900 dark:text-white">
                                            ₹{order.totalAmount}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {order.paymentMethod}
                                        </p>
                                    </div>

                                    {order.orderStatus === 'DELIVERED' && activeTab === 'history' && (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleReorder(order);
                                                }}
                                                className="flex items-center gap-2 bg-brand-orange text-white px-4 py-2 rounded-xl text-sm font-bold"
                                            >
                                                <RefreshCw size={16} /> Reorder
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            <AnimatePresence>
                {isModalOpen && selectedOrder && (
                    <OrderDetailsModal
                        order={selectedOrder}
                        onClose={() => setIsModalOpen(false)}
                        onCancel={cancelOrder}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

function OrderDetailsModal({ order, onClose, onCancel }) {
    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-dark-card rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
                <div className="p-6 md:p-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-3xl font-black text-slate-900 dark:text-white">
                            Order Details
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
                        >
                            <X size={24} className="text-slate-700 dark:text-slate-300" />
                        </button>
                    </div>

                    <div className="mb-8">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-24 h-24 bg-gradient-to-br from-brand-orange to-brand-orange-light rounded-2xl flex items-center justify-center text-4xl text-white">
                                🍽️
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                                    {order.restaurantName}
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400">
                                    {order.orderNumber} • {new Date(order.createdAt).toLocaleString()}
                                </p>
                                <div className={`mt-2 inline-block px-3 py-1 rounded-xl text-xs font-bold ${statusConfig[order.orderStatus]?.color}`}>
                                    {statusConfig[order.orderStatus]?.icon} {statusConfig[order.orderStatus]?.label}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <h4 className="font-bold text-slate-900 dark:text-white mb-3">
                                Order Items
                            </h4>
                            {order.items?.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                    <span className="text-slate-700 dark:text-slate-300">
                                        {item.quantity}x {item.foodName}
                                    </span>
                                    <span className="font-bold text-slate-900 dark:text-white">
                                        ₹{item.totalPrice}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {order.user && (
                            <div className="space-y-3 mb-8 bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl">
                                <h4 className="font-bold text-slate-900 dark:text-white">
                                    Delivery Address
                                </h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    {order.user.fullName} • {order.user.phoneNumber}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    {order.user.houseNumber}, {order.user.street}
                                </p>
                                {order.user.landmark && (
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Landmark: {order.user.landmark}
                                    </p>
                                )}
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                    {order.user.city}, {order.user.state} - {order.user.pincode}
                                </p>
                            </div>
                        )}

                        <div className="space-y-2 mb-8 bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl">
                            <h4 className="font-bold text-slate-900 dark:text-white mb-3">
                                Payment Details
                            </h4>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
                                <span className="font-bold text-slate-900 dark:text-white">
                                    ₹{order.items?.reduce((sum, item) => sum + item.totalPrice, 0)}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-600 dark:text-slate-400">Delivery Fee</span>
                                <span className="font-bold text-slate-900 dark:text-white">₹40</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-slate-600 dark:text-slate-400">Taxes</span>
                                <span className="font-bold text-slate-900 dark:text-white">₹20</span>
                            </div>
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                                <span className="text-slate-900 dark:text-white font-black">Total</span>
                                <span className="text-2xl font-black text-brand-orange">
                                    ₹{order.totalAmount}
                                </span>
                            </div>
                        </div>

                        <div className="flex gap-4 flex-wrap">
                            {order.orderStatus === 'OUT_FOR_DELIVERY' && (
                                <button
                                    onClick={() => { }}
                                    className="flex items-center gap-2 flex-1 bg-gradient-to-r from-brand-orange to-brand-orange-light text-white py-3 px-6 rounded-xl font-bold"
                                >
                                    <MapPin size={20} /> Track Order
                                </button>
                            )}
                            {(order.orderStatus === 'PENDING' || order.orderStatus === 'CONFIRMED') && (
                                <button
                                    onClick={() => onCancel(order.orderId)}
                                    className="flex items-center gap-2 flex-1 bg-red-500 text-white py-3 px-6 rounded-xl font-bold"
                                >
                                    <X size={20} /> Cancel Order
                                </button>
                            )}
                            <button
                                onClick={() => { }}
                                className="flex items-center gap-2 flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white py-3 px-6 rounded-xl font-bold"
                            >
                                <Phone size={20} /> Contact Restaurant
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
