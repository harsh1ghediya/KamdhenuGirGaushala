import { useState, useRef, useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import Label from "../form/Label";
import Input from "../auth/InputField";
import Button from "../ui/button/Button";
import FileInput from "../form/input/FileInput";
import ComponentCard from "../common/ComponentCard";
import { addProduct } from "../api/user.api";

/* ---------------- REQUIRED MARK ---------------- */
const Required = () => <span className="ml-1 text-red-500">*</span>;

/* ---------------- TYPES ---------------- */
interface AddProductInputs {
  name: string;
  productType: string;
  description: string;
  price: number;
  quantity: number;
  quantityType: string;
  tag: string;
  photos: FileList;
}

/* ---------------- VALIDATION ---------------- */
const schema: yup.SchemaOf<AddProductInputs> = yup.object({
  name: yup.string().required("Product name is required"),
  productType: yup.string().required("Product type is required"),
  description: yup.string().required("Description is required"),
  price: yup.number().typeError("Price must be a number").required(),
  quantity: yup.number().typeError("Quantity must be a number").required(),
  quantityType: yup.string().required("Quantity type is required"),
  tag: yup.string().required("Tag is required"),
  photos: yup
    .mixed()
    .test("required", "At least one image is required", (value) => {
      return value && (value as FileList).length > 0;
    }) as any,
});

export default function AddProduct() {
  const {
    register,
    handleSubmit,
    reset,
    resetField,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm<AddProductInputs>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [previews, setPreviews] = useState<string[]>([]);

  const messageTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  /* ---------------- FILE CHANGE (MULTIPLE) ---------------- */
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    // set value for RHF
    setValue("photos", files, { shouldValidate: true });
    clearErrors("photos");

    // generate previews
    const urls = Array.from(files).map((file) =>
      URL.createObjectURL(file)
    );
    setPreviews(urls);
  };

  /* ---------------- CLEANUP PREVIEWS ---------------- */
  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  /* ---------------- REMOVE SINGLE IMAGE ---------------- */
  const removeImage = (index: number) => {
    const updatedPreviews = previews.filter((_, i) => i !== index);
    setPreviews(updatedPreviews);

    if (updatedPreviews.length === 0) {
      resetField("photos");
    }
  };

  /* ---------------- SUBMIT ---------------- */
  const onSubmit: SubmitHandler<AddProductInputs> = async (data) => {
    setLoading(true);
    setMessage(null);

    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
    }

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("productType", data.productType);
      formData.append("description", data.description);
      formData.append("price", data.price.toString());
      formData.append("quantity", data.quantity.toString());
      formData.append("quantityType", data.quantityType);
      formData.append("tag", data.tag);

      // append multiple images
      Array.from(data.photos).forEach((file) => {
        formData.append("photos", file);
      });

      // debug
      console.log("---- FormData ----");
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await addProduct(formData);

      if (response.statusCode === 1) {
        setMessage("Product added successfully");
        reset();
        setPreviews([]);
      } else {
        setMessage(response.message || "Failed to add product");
      }
    } catch (error: any) {
      setMessage(error?.message || "Something went wrong");
    } finally {
      setLoading(false);
      messageTimeoutRef.current = setTimeout(() => {
        setMessage(null);
      }, 3000);
    }
  };

  return (
    <ComponentCard title="Add Product">
      <div className="w-full px-6">
        <div className="mx-auto max-w-5xl">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {/* PRODUCT NAME */}
            <div>
              <Label>
                Product Name <Required />
              </Label>
              <Input {...register("name")} />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* PRODUCT TYPE */}
            <div>
              <Label>
                Product Type <Required />
              </Label>
              <Input {...register("productType")} />
            </div>

            {/* DESCRIPTION */}
            <div className="md:col-span-2">
              <Label>
                Description <Required />
              </Label>
              <textarea
                {...register("description")}
                rows={4}
                className="w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            {/* PRICE */}
            <div>
              <Label>
                Price <Required />
              </Label>
              <Input type="number" {...register("price")} />
            </div>

            {/* QUANTITY */}
            <div>
              <Label>
                Quantity <Required />
              </Label>
              <Input type="number" {...register("quantity")} />
            </div>

            {/* QUANTITY TYPE */}
            <div>
              <Label>
                Quantity Type <Required />
              </Label>
              <Input {...register("quantityType")} />
            </div>

            {/* TAG */}
            <div>
              <Label>
                Tag <Required />
              </Label>
              <Input {...register("tag")} />
            </div>

            {/* PHOTOS */}
            <div className="md:col-span-2">
              <Label>
                Photos <Required />
              </Label>

              <FileInput
                multiple
                accept="image/*"
                onChange={handleFileChange}
              />

              {errors.photos && (
                <p className="text-sm text-red-500">
                  {errors.photos.message as string}
                </p>
              )}

              {/* PREVIEWS */}
              {previews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-5">
                  {previews.map((src, index) => (
                    <div key={index} className="relative">
                      <img
                        src={src}
                        className="h-28 w-full rounded-md border object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute right-1 top-1 rounded bg-red-600 px-2 text-xs text-white"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* MESSAGE */}
            {message && (
              <div className="md:col-span-2 rounded-md bg-blue-50 px-4 py-2 text-blue-700">
                {message}
              </div>
            )}

            {/* ACTION BUTTONS */}
            <div className="md:col-span-2 flex gap-3">
              <Button type="submit" disabled={loading}>
                {loading ? "Adding..." : "Add Product"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  reset();
                  setPreviews([]);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </ComponentCard>
  );
}
