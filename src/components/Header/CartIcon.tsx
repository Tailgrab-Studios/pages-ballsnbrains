import React from 'react';
import { BsHandbag } from 'react-icons/bs';

interface CartIconProps {
    size?: number;
    width?: number;
    height?: number;
    className?: string;
    color?: string;
}

const CartIcon: React.FC<CartIconProps> = ({
    size = 24,
    width,
    height,
    className = "",
    color = "text-primary"
}) => {
    return (
        <div className={`cart ${className}`}>
            <BsHandbag
                size={size}
                width={width}
                height={height}
                aria-label="Shopping Cart"
                title='Shopping Cart'
                aria-hidden='false'
                className={`${color} cursor-pointer`}
            />
        </div>
    );
};

export default CartIcon;
