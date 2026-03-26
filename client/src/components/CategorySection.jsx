import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiGetCategories } from "../api/product";

// ── Skeleton loader ──
const SkeletonCard = () => (
  <div className="rounded-sm overflow-hidden bg-gray-100 animate-pulse">
    <div className="h-72 md:h-80 bg-gray-200" />
  </div>
);

const CategorySection = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await apiGetCategories();
        if (res.success) setCategories(res.result);
      } catch (error) {
        console.error("Lỗi tải danh mục:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (!loading && categories.length === 0) return null;

  return (
    <section className="py-20 md:py-28 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ── Header ── */}
        <div className="flex items-end justify-between mb-12 border-b border-gray-200 pb-6">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 mb-2">
              Bộ sưu tập
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-black uppercase tracking-wide">
              Danh Mục Nổi Bật
            </h2>
          </div>

          <Link
            to="/shop"
            className="hidden md:flex items-center gap-2 text-sm font-bold text-black uppercase tracking-widest hover:text-gray-500 transition-colors group"
          >
            Xem tất cả
            <ArrowRight size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : categories.map((cat) => (
                <Link
                  key={cat._id}
                  to={`/shop?category=${cat.slug}`}
                  className="group relative block overflow-hidden rounded-sm bg-gray-100"
                >
                  {/* Image */}
                  <div className="relative h-72 md:h-80 overflow-hidden">
                    <img
                      src={cat.image || "https://placehold.co/400x600/e5e7eb/9ca3af?text=No+Image"}
                      alt={cat.name}
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end">
                      <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-2">
                        {cat.name}
                      </h3>
                      <div className="flex items-center gap-2 overflow-hidden">
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          Khám phá ngay
                        </span>
                        <ArrowRight size={14} className="text-white transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 delay-75" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
        </div>

        {/* ── Mobile CTA ── */}
        <div className="mt-10 text-center md:hidden">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black border border-black px-8 py-3 rounded-sm hover:bg-black hover:text-white transition-colors"
          >
            Xem tất cả danh mục <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;