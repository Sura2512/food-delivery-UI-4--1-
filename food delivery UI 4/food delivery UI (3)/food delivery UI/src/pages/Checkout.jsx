import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Checkout() {
    const [profile, setProfile] = useState(null);
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [editProfile, setEditProfile] = useState({
        fullName: '',
        phoneNumber: '',
        houseNumber: '',
        street: '',
        landmark: '',
        city: '',
        state: '',
        country: 'India',
        pincode: ''
    });
    const [fieldErrors, setFieldErrors] = useState({});
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [upiId, setUpiId] = useState('');
    const [error, setError] = useState('');
    const [modalError, setModalError] = useState('');
    const [coupon, setCoupon] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const navigate = useNavigate();
    const { items, totalPrice, clearCart } = useCart();
    const { user } = useAuth();

    const deliveryFee = 40;
    const platformFee = 5;
    const finalTotal = totalPrice + deliveryFee + platformFee;

    useEffect(() => {
        if (user?.id) {
            fetchProfile();
        }
    }, [user?.id]);

    useEffect(() => {
        if (toastMessage) {
            const timer = setTimeout(() => {
                setToastMessage('');
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [toastMessage]);

    const fetchProfile = async () => {
        try {
            const res = await api.get(`/users/profile?userId=${user?.id}`);
            setProfile(res.data);
            // Initialize editProfile with user's data, defaulting phoneNumber to user.mobile if needed
            setEditProfile({
                fullName: res.data.fullName || '',
                phoneNumber: res.data.phoneNumber || user?.mobile || '',
                houseNumber: res.data.houseNumber || '',
                street: res.data.street || '',
                landmark: res.data.landmark || '',
                city: res.data.city || '',
                state: res.data.state || '',
                country: res.data.country || 'India',
                pincode: res.data.pincode || ''
            });
        } catch (error) {
            console.error('Failed to fetch profile:', error);
        }
    };

    const getErrorMessage = (err) => {
        if (err?.response?.data?.message) {
            return err.response.data.message;
        } else if (err?.response?.status === 401) {
            return 'Session expired. Please login again.';
        } else if (err?.response?.status === 403) {
            return 'Access denied.';
        } else if (err?.response?.status === 500) {
            return 'Server error. Please try again later.';
        } else if (err?.response?.data) {
            if (typeof err.response.data === 'object') {
                const errors = Object.values(err.response.data);
                if (errors.length > 0) {
                    return errors[0];
                }
            }
            if (typeof err.response.data === 'string') {
                return err.response.data;
            }
        } else {
            return 'Unable to connect to the server. Please try again.';
        }
        return 'An unexpected error occurred';
    };

    const handleSaveProfile = async () => {
        setModalError('');
        setFieldErrors({});
        
        // Frontend validation first
        const errors = {};
        if (!editProfile.fullName?.trim()) errors.fullName = 'Full name is required';
        if (!editProfile.phoneNumber?.trim()) {
            errors.phoneNumber = 'Phone number is required';
        } else if (!/^\d{10}$/.test(editProfile.phoneNumber)) {
            errors.phoneNumber = 'Please enter a valid 10-digit phone number';
        }
        if (!editProfile.houseNumber?.trim()) errors.houseNumber = 'House number is required';
        if (!editProfile.street?.trim()) errors.street = 'Street is required';
        if (!editProfile.city?.trim()) errors.city = 'City is required';
        if (!editProfile.state?.trim()) errors.state = 'State is required';
        if (!editProfile.pincode?.trim()) {
            errors.pincode = 'Pincode is required';
        } else if (!/^\d{4,6}$/.test(editProfile.pincode)) {
            errors.pincode = 'Pincode must be 4-6 digits';
        }
        
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }
        
        try {
            await api.put(`/users/profile?userId=${user?.id}`, editProfile);
            setToastMessage('Profile saved successfully!');
            fetchProfile();
            setIsProfileModalOpen(false);
        } catch (error) {
            console.error('Failed to save profile:', error);
            if (error?.response?.data && typeof error.response.data === 'object') {
                setFieldErrors(error.response.data);
            } else {
                setModalError(getErrorMessage(error));
            }
        }
    };

    const placeOrder = async (e) => {
        e.preventDefault();
        setError('');

        console.log("=== Checkout Debug ===");
        console.log("User object:", user);
        console.log("Cart items:", items);
        console.log("First cart item:", items[0]);
        console.log("First cart item restaurant:", items[0]?.restaurant);
        console.log("Restaurant ID:", items[0]?.restaurant?.id);

        if (!profile?.fullName) {
            setError('Please complete your delivery profile first');
            return;
        }
        if (!items.length) {
            setError('Cart is empty');
            return;
        }
        if (paymentMethod === 'UPI' && !/^[\w.]+@[\w.]+$/i.test(upiId)) {
            setError('Enter valid UPI ID');
            return;
        }
        setIsLoading(true);

        try {
            const restaurantId = items[0]?.restaurant?.id;
            const orderItems = items.map(item => ({
                foodItemId: item.id,
                quantity: item.quantity
            }));
            const orderData = {
                restaurantId,
                paymentMethod,
                discountAmount: 0,
                items: orderItems
            };
            console.log("Order data being sent:", orderData);
            console.log("User ID being sent:", user?.id);
            
            if (!restaurantId) {
                setError("Cart items don't have restaurant info! Please clear your cart and re-add items!");
                setIsLoading(false);
                return;
            }
            
            const response = await api.post(`/orders/place?userId=${user?.id}`, orderData);
            console.log("Order response:", response.data);
            clearCart();
            navigate('/success', {
                state: {
                    order: response.data,
                    items,
                    totalPrice: finalTotal,
                    payment: { method: paymentMethod.toLowerCase(), upiId },
                    coupon
                }
            });
        } catch (error) {
            console.error('Checkout failed:', error);
            setError(getErrorMessage(error));
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (field, value) => {
        setEditProfile(prev => ({
            ...prev,
            [field]: value
        }));
        if (fieldErrors[field]) {
            setFieldErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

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
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-8">
                Checkout
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                    <div className="bg-light-card dark:bg-dark-card rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-dark-border">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Delivery Address
                            </h2>
                            <button
                                onClick={() => {
                                    setFieldErrors({});
                                    setIsProfileModalOpen(true);
                                }}
                                className="flex items-center gap-2 bg-brand-orange text-white px-4 py-2 rounded-xl text-sm font-bold"
                            >
                                Edit Address
                            </button>
                        </div>
                        {profile?.fullName ? (
                            <div className="p-6 border-2 border-brand-orange bg-brand-orange/5 dark:bg-brand-orange/10 rounded-2xl">
                                <p className="font-bold text-slate-900 dark:text-white text-lg">
                                    {profile.fullName}
                                </p>
                                <p className="text-slate-600 dark:text-slate-300">
                                    {profile.phoneNumber}
                                </p>
                                <p className="text-slate-600 dark:text-slate-300 mt-2">
                                    {profile.houseNumber}, {profile.street}
                                    {profile.landmark && `, ${profile.landmark}`}
                                </p>
                                <p className="text-slate-500 dark:text-slate-400">
                                    {profile.city}, {profile.state} - {profile.pincode}
                                </p>
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <div className="text-6xl mb-4">📍</div>
                                <p className="text-slate-500 dark:text-slate-400 mb-6">
                                    No delivery address set. Please add one to get started!
                                </p>
                                <button
                                    onClick={() => setIsProfileModalOpen(true)}
                                    className="bg-brand-orange text-white px-6 py-3 rounded-xl font-bold"
                                >
                                    Add Address
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="bg-light-card dark:bg-dark-card rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-dark-border">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                            Payment
                        </h2>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => setPaymentMethod('COD')}
                                className={`p-4 rounded-xl border flex-1 min-w-[140px] text-center ${
                                    paymentMethod === 'COD'
                                        ? 'border-brand-orange bg-brand-orange/10 text-brand-orange'
                                        : 'border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-slate-800'
                                }`}
                            >
                                <p className="font-bold">Cash on Delivery</p>
                            </button>
                            <button
                                onClick={() => setPaymentMethod('UPI')}
                                className={`p-4 rounded-xl border flex-1 min-w-[140px] text-center ${
                                    paymentMethod === 'UPI'
                                        ? 'border-brand-orange bg-brand-orange/10 text-brand-orange'
                                        : 'border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-slate-800'
                                }`}
                            >
                                <p className="font-bold">UPI</p>
                            </button>
                        </div>
                        {paymentMethod === 'UPI' && (
                            <div className="mt-4">
                                <input
                                    type="text"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                    placeholder="Enter UPI ID (e.g., name@upi)"
                                    className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white"
                                />
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-4">
                    <div className="bg-light-card dark:bg-dark-card rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-dark-border sticky top-32">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                            Order Summary
                        </h2>
                        {items.map(item => (
                            <div key={item.id} className="flex items-center justify-between mb-3 text-slate-700 dark:text-slate-300">
                                <span>{item.name} x {item.quantity}</span>
                                <span>₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                        <input
                            value={coupon}
                            onChange={(e) => setCoupon(e.target.value)}
                            placeholder="Coupon"
                            className="w-full p-3 border border-slate-200 dark:border-dark-border rounded-xl my-4 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                        />
                        <div className="space-y-2 mb-6 pt-4 border-t border-slate-100 dark:border-slate-700">
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Subtotal</span>
                                <span>₹{totalPrice}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Delivery</span>
                                <span>₹{deliveryFee}</span>
                            </div>
                            <div className="flex justify-between text-slate-600 dark:text-slate-400">
                                <span>Platform Fee</span>
                                <span>₹{platformFee}</span>
                            </div>
                        </div>
                        <div className="flex justify-between text-2xl font-black text-slate-900 dark:text-white border-t border-slate-200 dark:border-dark-border pt-4">
                            <span>Total</span>
                            <span>₹{finalTotal}</span>
                        </div>
                        {error && (
                            <p className="text-red-500 text-sm mt-4">
                                {error}
                            </p>
                        )}
                        <button
                            onClick={placeOrder}
                            disabled={isLoading}
                            className="w-full mt-6 bg-gradient-to-r from-brand-orange to-brand-orange-light text-white py-4 rounded-xl font-bold hover:shadow-xl"
                        >
                            {isLoading ? 'Placing Order...' : 'Place Order'}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isProfileModalOpen && (
                    <ProfileModal
                        profile={editProfile}
                        setProfile={setEditProfile}
                        fieldErrors={fieldErrors}
                        setFieldErrors={setFieldErrors}
                        onSave={handleSaveProfile}
                        onClose={() => {
                            setIsProfileModalOpen(false);
                            setFieldErrors({});
                        }}
                        error={modalError}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

function ProfileModal({ profile, setProfile, fieldErrors, setFieldErrors, onSave, onClose, error }) {
    const handleInputChange = (field, value) => {
        setProfile(prev => ({
            ...prev,
            [field]: value
        }));
        // Clear the error for this field when user types
        if (fieldErrors[field]) {
            setFieldErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };
    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-dark-card rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
                <div className="p-6 md:p-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                            Edit Delivery Address
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full"
                        >
                            <X size={24} className="text-slate-700 dark:text-slate-300" />
                        </button>
                    </div>
                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 p-4 rounded-xl mb-4">
                            {error}
                        </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-1">
                            <input
                                value={profile.fullName}
                                onChange={(e) => handleInputChange('fullName', e.target.value)}
                                placeholder="Full Name"
                                className={`w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                                    fieldErrors.fullName ? 'border-red-500' : 'border-slate-200 dark:border-dark-border'
                                } text-slate-900 dark:text-white`}
                            />
                            {fieldErrors.fullName && (
                                <p className="text-xs text-red-500">{fieldErrors.fullName}</p>
                            )}
                        </div>
                        <div className="space-y-1">
                            <input
                                type="tel"
                                value={profile.phoneNumber}
                                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                                placeholder="Phone Number"
                                className={`w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                                    fieldErrors.phoneNumber ? 'border-red-500' : 'border-slate-200 dark:border-dark-border'
                                } text-slate-900 dark:text-white`}
                            />
                            {fieldErrors.phoneNumber && (
                                <p className="text-xs text-red-500">{fieldErrors.phoneNumber}</p>
                            )}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-1">
                            <input
                                value={profile.houseNumber}
                                onChange={(e) => handleInputChange('houseNumber', e.target.value)}
                                placeholder="House Number"
                                className={`w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                                    fieldErrors.houseNumber ? 'border-red-500' : 'border-slate-200 dark:border-dark-border'
                                } text-slate-900 dark:text-white`}
                            />
                            {fieldErrors.houseNumber && (
                                <p className="text-xs text-red-500">{fieldErrors.houseNumber}</p>
                            )}
                        </div>
                        <div className="space-y-1">
                            <input
                                value={profile.landmark}
                                onChange={(e) => handleInputChange('landmark', e.target.value)}
                                placeholder="Landmark (Optional)"
                                className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white"
                            />
                        </div>
                    </div>
                    <div className="space-y-1 mb-4">
                        <input
                            value={profile.street}
                            onChange={(e) => handleInputChange('street', e.target.value)}
                            placeholder="Street"
                            className={`w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                                fieldErrors.street ? 'border-red-500' : 'border-slate-200 dark:border-dark-border'
                            } text-slate-900 dark:text-white`}
                        />
                        {fieldErrors.street && (
                            <p className="text-xs text-red-500">{fieldErrors.street}</p>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="space-y-1">
                            <input
                                value={profile.city}
                                onChange={(e) => handleInputChange('city', e.target.value)}
                                placeholder="City"
                                className={`w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                                    fieldErrors.city ? 'border-red-500' : 'border-slate-200 dark:border-dark-border'
                                } text-slate-900 dark:text-white`}
                            />
                            {fieldErrors.city && (
                                <p className="text-xs text-red-500">{fieldErrors.city}</p>
                            )}
                        </div>
                        <div className="space-y-1">
                            <input
                                value={profile.state}
                                onChange={(e) => handleInputChange('state', e.target.value)}
                                placeholder="State"
                                className={`w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                                    fieldErrors.state ? 'border-red-500' : 'border-slate-200 dark:border-dark-border'
                                } text-slate-900 dark:text-white`}
                            />
                            {fieldErrors.state && (
                                <p className="text-xs text-red-500">{fieldErrors.state}</p>
                            )}
                        </div>
                        <div className="space-y-1">
                            <input
                                value={profile.pincode}
                                onChange={(e) => handleInputChange('pincode', e.target.value)}
                                placeholder="Pincode"
                                className={`w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border ${
                                    fieldErrors.pincode ? 'border-red-500' : 'border-slate-200 dark:border-dark-border'
                                } text-slate-900 dark:text-white`}
                            />
                            {fieldErrors.pincode && (
                                <p className="text-xs text-red-500">{fieldErrors.pincode}</p>
                            )}
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={onClose}
                            className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white py-4 rounded-xl font-bold"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onSave}
                            className="flex-1 bg-gradient-to-r from-brand-orange to-brand-orange-light text-white py-4 rounded-xl font-bold"
                        >
                            Save Address
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
