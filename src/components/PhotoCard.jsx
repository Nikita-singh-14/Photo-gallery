import React from "react";

const PhotoCard = ({ photo, isFav, toggleFav }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col transition-transform hover:scale-[1.02]">
            <div className="aspect-[4/3] overflow-hidden">
                <img
                    src={photo.download_url}
                    alt={photo.author}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
            </div>
            <div className="p-4 flex items-center justify-between">
                <span className="text-gray-800 font-medium truncate mr-2" title={photo.author}>
                    {photo.author}
                </span>
                <button
                    onClick={() => toggleFav(photo.id)}
                    className={`focus:outline-none transition-colors duration-200 ${isFav ? "text-red-500" : "text-gray-300 hover:text-red-400"
                        }`}
                    aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 fill-current"
                        viewBox="0 0 24 24"
                    >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default React.memo(PhotoCard);
