import { useState, useRef } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router";

import Label from "../form/Label";
import Input from "../auth/InputField";
import Button from "../ui/button/Button";
import ComponentCard from "../common/ComponentCard";
import { addTestimonial } from "../api/user.api";

/* ---------------- REUSABLE REQUIRED ---------------- */
const Required = () => <span className="ml-1 text-red-500">*</span>;

/* ---------------- TYPES ---------------- */
interface AddTestimonialInputs {
  customerName: string;
  reattings: number;
  description: string;
  location: string;
}

/* ---------------- VALIDATION ---------------- */
const schema: yup.SchemaOf<AddTestimonialInputs> = yup.object({
  customerName: yup.string().required("Customer name is required"),
  reattings: yup
    .number()
    .typeError("Rating must be a number")
    .min(0)
    .max(5)
    .required("Rating is required"),
  description: yup.string().required("Description is required"),
  location: yup.string().required("Location is required"),
});

export default function AddTestimonial() {
  const navigate = useNavigate();
  const messageTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddTestimonialInputs>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  /* ---------------- SUBMIT ---------------- */
  const onSubmit: SubmitHandler<AddTestimonialInputs> = async (data) => {
    setLoading(true);
    setMessage(null);

    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
    }

    try {
      const response = await addTestimonial(data);

      if (response.statusCode === 1) {
        setMessage("Testimonial added successfully");
        reset();
        messageTimeoutRef.current = setTimeout(() => {
          navigate("/testimonials");
        }, 1200);
      } else {
        setMessage(response.message || "Failed to add testimonial");
      }
    } catch (error: any) {
      setMessage(error?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ComponentCard title="Add Testimonial">
      <div className="max-w-3xl px-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-6"
        >
          {/* CUSTOMER NAME */}
          <div>
            <Label>
              Customer Name <Required />
            </Label>
            <Input {...register("customerName")} />
            {errors.customerName && (
              <p className="text-sm text-red-500">
                {errors.customerName.message}
              </p>
            )}
          </div>

          {/* RATING */}
          <div>
            <Label>
              Rating (0–5) <Required />
            </Label>
            <Input type="number" step="0.5" {...register("reattings")} />
            {errors.reattings && (
              <p className="text-sm text-red-500">
                {errors.reattings.message}
              </p>
            )}
          </div>

          {/* LOCATION */}
          <div>
            <Label>
              Location <Required />
            </Label>
            <Input {...register("location")} />
            {errors.location && (
              <p className="text-sm text-red-500">
                {errors.location.message}
              </p>
            )}
          </div>

          {/* DESCRIPTION */}
          <div>
            <Label>
              Description <Required />
            </Label>
            <textarea
              {...register("description")}
              rows={4}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.description && (
              <p className="text-sm text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* MESSAGE */}
          {message && (
            <div className="rounded-md bg-blue-50 px-4 py-2 text-sm text-blue-700">
              {message}
            </div>
          )}

          {/* ACTION BUTTONS */}
          <div className="flex gap-3">
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Add Testimonial"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </ComponentCard>
  );
}
