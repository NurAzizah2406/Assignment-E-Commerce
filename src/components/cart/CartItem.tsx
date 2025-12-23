import { Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CartItem as CartItemType } from '../../types';
import './CartItem.css';

interface CartItemProps {
    item: CartItemType;
}

const CartItem = ({ item }: CartItemProps) => {
    const { updateQuantity, removeFromCart } = useCart();

    const handleQuantityChange = (newQuantity: number) => {
        if (newQuantity < 1) return;
        updateQuantity(item.id, newQuantity);
    };

    const formatPrice = (value: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    return (
        <div className="cart-item">
            <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
            </div>

            <div className="cart-item-info">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-price">{formatPrice(item.price)}</p>

                <div className="cart-item-actions">
                    <div className="quantity-stepper">
                        <button
                            className="stepper-btn"
                            onClick={() => handleQuantityChange(item.quantity - 1)}
                            disabled={item.quantity <= 1}
                        >
                            <Minus size={16} />
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button
                            className="stepper-btn"
                            onClick={() => handleQuantityChange(item.quantity + 1)}
                        >
                            <Plus size={16} />
                        </button>
                    </div>

                    <button
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                    >
                        <Trash2 size={18} />
                        <span className="hide-mobile">Hapus</span>
                    </button>
                </div>
            </div>

            <div className="cart-item-total hide-mobile">
                <span className="total-label">Subtotal</span>
                <span className="total-value">{formatPrice(item.price * item.quantity)}</span>
            </div>
        </div>
    );
};

export default CartItem;
