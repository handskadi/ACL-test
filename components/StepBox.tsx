import React from 'react';

interface StepBoxProps {
    number: number;
    title: string;
    description: string;
}

const StepBox: React.FC<StepBoxProps> = ({
    number,
    title,
    description
}) => {
    return (
        <div className="p-4 border border-[#D4D4D4] rounded-lg">
            {/* Circle with Number */}
            <div className="flex items-center justify-center w-12 h-12 bg-[#F5F5F5] rounded-full mb-4">
                <span className="text-2xl font-bold text-black">{number}</span>
            </div>
            
            {/* Title */}
            <h3 className="text-2xl font-bold mb-2">
                {title}
            </h3>
            
            {/* Description */}
            <p className="text-base text-gray-700">
                {description}
            </p>
        </div>
    );
};

export default StepBox;