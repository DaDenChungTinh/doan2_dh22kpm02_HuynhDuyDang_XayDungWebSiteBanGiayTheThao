// client/src/components/ProductCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    // === BẠN GIỮ NGUYÊN LOGIC XỬ LÝ DỮ LIỆU Ở ĐÂY ===
    const priceToShow = product.discountPrice ? product.discountPrice : product.price;
    // Lấy ảnh đại diện (giả sử lấy ảnh của màu đầu tiên)
    const coverImage = product.variants?.[0]?.images?.[0] || 'url-anh-mac-dinh';

    return (
        <div className="group flex flex-col bg-white overflow-hidden transition-all duration-300 hover:shadow-xl rounded-2xl border border-gray-100">
            {/* Khung chứa ảnh */}
            <Link to={`/product/${product.slug}`} className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center">
                {product.discountPrice > 0 && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded z-10">
                        Sale
                    </span>
                )}
                <img 
                    src={coverImage} 
                    alt={product.name} 
                    className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-105"
                />
            </Link>

            {/* Thông tin sản phẩm */}
            <div className="p-4 flex flex-col gap-2">
                <Link to={`/product/${product.slug}`}>
                    <h3 className="text-gray-900 font-semibold text-base line-clamp-2 hover:text-blue-600 transition-colors">
                        {product.name}
                    </h3>
                </Link>
                
                <div className="flex flex-col mt-auto">
                    <span className="text-black font-extrabold text-lg">
                        {priceToShow?.toLocaleString('vi-VN')} ₫
                    </span>
                    {product.discountPrice > 0 && (
                        <span className="text-gray-400 text-sm line-through decoration-gray-300">
                            {product.price?.toLocaleString('vi-VN')} ₫
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;