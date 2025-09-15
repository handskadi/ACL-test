// components/PhoneButton2.tsx
import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

interface PhoneButton2Props {
    showIcon?: boolean;
    children: React.ReactNode;
    phoneNumber: string;
    hiddenPhoneNumber?: string;
    backgroundColor?: string;
    textColor?: string;
    iconColor?: string;
    className?: string;
}

const PhoneButton2: React.FC<PhoneButton2Props> = ({ 
    showIcon = true, 
    children, 
    phoneNumber,
    hiddenPhoneNumber,
    backgroundColor = '#2563EB',
    textColor = '#FFFFFF',
    iconColor = '#FFFFFF',
    className = ''
}) => {
    const shadowStyles = {
        backgroundColor,
        color: textColor,
        boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25), inset 4px 4px 8px 1px rgba(255, 255, 255, 0.15)'
    };

    return (
        <a
            href={`tel:${phoneNumber}`}
            className={`w-full max-w-72 flex gap-6 items-center justify-center px-8 py-4 rounded-lg ${className}`}
            style={shadowStyles}
        >
            {showIcon && (
                <div className="animate-[ring_1s_ease-in-out_infinite]">
                    <FaPhoneAlt size={20} color={iconColor} />
                </div>
            )}
            <span className="uppercase font-extrabold text-base">
                {children}
                {hiddenPhoneNumber && (
                    <span className="opacity-0 select-none pointer-events-none absolute">
                        {hiddenPhoneNumber}
                    </span>
                )}
            </span>
        </a>
    );
};

export default PhoneButton2;