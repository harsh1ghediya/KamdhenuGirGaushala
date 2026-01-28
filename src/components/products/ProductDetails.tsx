import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import defaultImage from "../../assets/images/default.png";
import Badge from "../ui/badge/Badge";
import ComponentCard from "../common/ComponentCard";
import { fetchProductDetails } from "../api/user.api";

interface ProductDetails {
  _id: string;
  name: string;
  productType: string;
  description: string;
  price: number;
  quantity: number;
  quantityType: string;
  tag: string;
  images: string[];
  isActive: boolean;
}

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [imageBase, setImageBase] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const loadDetails = async () => {
      const response = await fetchProductDetails({ id });
      if (response.statusCode === 1) {
        setProduct(response.result.productData);
        setImageBase(response.result.imageBase);
      }
    };

    loadDetails();
  }, [id]);

  if (!product) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-4">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-sm font-medium text-brand-500 hover:underline"
      >
        ← Back to Products
      </button>

      <ComponentCard title="Product Details">
        <div className="space-y-8">
          {/* PRODUCT INFO */}
          <div>
            {/* <h2 className="mb-6 text-2xl font-semibold text-gray-800">
              {product.name}
            </h2> */}

            <div className="grid grid-cols-1 gap-y-3 sm:grid-cols-2">
              <InfoRow label="Product name" value={product.name} />
              <InfoRow label="Type" value={product.productType} />
              <InfoRow label="Tag" value={product.tag} />
              <InfoRow label="Price" value={`₹${product.price}`} />
              <InfoRow
                label="Quantity"
                value={`${product.quantity} ${product.quantityType}`}
              />
              <InfoRow
                label="Description"
                value={product.description}
                full
              />
              <div className="flex items-center gap-4 sm:col-span-2">
                <span className="w-28 font-medium text-gray-600">Status</span>
                <span>:</span>
                <Badge size="sm" color={product.isActive ? "success" : "error"}>
                  {product.isActive ? "Active" : "Inactive"}
                </Badge>
              </div>
            </div>
          </div>

          {/* PRODUCT IMAGES */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-800">
              Product Images
            </h3>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {product.images.length > 0 ? (
                product.images.map((img, index) => (
                  <img
                    key={index}
                    src={`${imageBase}${img}`}
                    alt={`product-${index}`}
                    onClick={() =>
                      setPreviewImage(`${imageBase}${img}`)
                    }
                    className="h-32 w-full cursor-pointer rounded-lg border object-cover shadow-sm hover:scale-105 transition"
                  />
                ))
              ) : (
                <img
                  src={defaultImage}
                  alt="default"
                  className="h-32 w-32 rounded-lg border object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </ComponentCard>

      {/* FULL SCREEN IMAGE PREVIEW (NO TEXT) */}
      {previewImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-3 -right-3 rounded-full bg-white px-3 py-1 text-lg font-bold"
            >
              ✕
            </button>
            <img
              src={previewImage}
              alt="Preview"
              className="max-h-[90vh] max-w-[90vw] rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- ALIGNED INFO ROW ---------- */
function InfoRow({
  label,
  value,
  full = false,
}: {
  label: string;
  value: string;
  full?: boolean;
}) {
  return (
    <div
      className={`flex gap-4 ${
        full ? "sm:col-span-2" : ""
      }`}
    >
      <span className="w-28 font-medium text-gray-600">{label}</span>
      <span>:</span>
      <span className="text-gray-800">{value}</span>
    </div>
  );
}
