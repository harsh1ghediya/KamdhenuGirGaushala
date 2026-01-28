import { useEffect, useState } from "react";
import {
  BoxIconLine,
  ListIcon,
} from "../icons";
import { fetchProductListCount, fetchTestimonialsListCount } from "../components/api/user.api";


export default function Dashboard() {
  const [productCount, setProductCount] = useState<number>(0);
  const [testimonialCount, setTestimonialCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    Promise.all([fetchProductListCount(), fetchTestimonialsListCount()])
      .then(([productRes, testimonialRes]) => {
        if (productRes.statusCode === 1) {
          setProductCount(productRes.result.totalCount);
        }
        if (testimonialRes.statusCode === 1) {
          setTestimonialCount(testimonialRes.result.totalCount);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch dashboard counts", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">

      {/* PRODUCTS COUNT */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <BoxIconLine className="text-gray-800 size-6 dark:text-white/90" />
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Products
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {loading ? "Loading..." : productCount}
            </h4>
          </div>

          {/* <Badge color="success">
            <ArrowUpIcon />
            Live
          </Badge> */}
        </div>
      </div>

      {/* TESTIMONIALS COUNT */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <ListIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>

        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Testimonials
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              {loading ? "Loading..." : testimonialCount}
            </h4>
          </div>

          {/* <Badge color="success">
            <ArrowUpIcon />
            Live
          </Badge> */}
        </div>
      </div>

    </div>
  );
}
