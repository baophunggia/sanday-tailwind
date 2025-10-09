import { useState } from "react";

export const Review = () => {
    const [rating, setRating] = useState(0);

    return (
        <div className="space-x-1 mb-1">
            {[1, 2, 3, 4, 5].map(star => (
                <span
                    key={star}
                    onClick={() => setRating(star)}
                    className={`inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-sm border-2 border-[#EEF2FF] ${star <= rating ? 'text-yellow-500' : 'text-gray-400'} `}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className={`h-10 w-10 ${star <= rating && 'fill-yellow-300'}`}>
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                    </svg>
                </span>
                //  <button
                //     key={star}
                //     onClick={() => setRating(star)}
                //     className={`cursor-pointer text-2xl transition-colors ${star <= rating ? 'text-yellow-400' : 'text-gray-300'
                //         } hover:text-yellow-300`}
                // >
                //     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="h-6 w-6">
                //         <path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                //     </svg>
                // </button>
            ))}
            <span className="ml-2 text-gray-600">({rating}/5)</span>
        </div>
    );
};