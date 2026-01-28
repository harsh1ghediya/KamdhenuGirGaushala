import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import Label from "../form/Label";
import Input from "./InputField";
import Button from "../ui/button/Button";
import { login } from "../api/auth.api";

/* ---------------- TYPES ---------------- */
interface LoginFormInputs {
    name: string;
    password: string;
}

/* ---------------- VALIDATION ---------------- */
const schema: yup.SchemaOf<LoginFormInputs> = yup.object({
    name: yup.string().required("Username is required"),
    password: yup.string().required("Password is required"),
});

export default function LoginForm() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormInputs>({
        resolver: yupResolver(schema),
        mode: "onChange",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loginError, setLoginError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    // store timeout reference
    const errorTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
        setLoginError(null);
        setLoading(true);

        // clear old timeout if exists
        if (errorTimeoutRef.current) {
            clearTimeout(errorTimeoutRef.current);
        }

        try {
            const response = await login({
                userName: data.name,
                password: data.password,
            });

            if (response.statusCode === 1 && response.result?.token) {
                localStorage.setItem("token", response.result.token);
                localStorage.setItem("userName", response.result.userName);
                localStorage.setItem("role", response.result.role); // optional
                navigate("/");
            } else if (response.statusCode === 0) {
                setLoginError(response.message || "Invalid username or password");
                // auto remove error after 3 seconds
                errorTimeoutRef.current = setTimeout(() => {
                    setLoginError(null);
                }, 3000);
            }

        } catch (error: any) {
            setLoginError(error?.message || "Something went wrong");
            errorTimeoutRef.current = setTimeout(() => {
                setLoginError(null);
            }, 3000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

                {/* Title */}
                <h1 className="text-center text-2xl font-bold text-orange-600 mb-1">
                    Kamdhenu Gaushala
                </h1>
                <p className="text-center text-gray-500 mb-6">
                    Sign in to your account
                </p>

                <h2 className="mb-2 text-xl font-semibold text-gray-800 text-center">
                    Sign In
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-6">

                    {/* USER NAME */}
                    <div>
                        <Label>
                            User Name <span className="text-error-500">*</span>
                        </Label>
                        <Input
                            type="text"
                            placeholder="Enter your user name"
                            {...register("name")}
                        />
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <Label>
                            Password <span className="text-error-500">*</span>
                        </Label>
                        <div className="relative">
                            <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                {...register("password")}
                            />
                            <span
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                            >
                                {showPassword ? (
                                    <EyeIcon className="size-5 fill-gray-500" />
                                ) : (
                                    <EyeCloseIcon className="size-5 fill-gray-500" />
                                )}
                            </span>
                        </div>
                        {errors.password && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* ERROR MESSAGE BOX */}
                    {loginError && (
                        <div className="rounded-md border border-red-300 bg-red-50 px-4 py-2 text-sm text-red-700">
                            {loginError}
                        </div>
                    )}

                    {/* SUBMIT BUTTON */}
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? "Signing in..." : "Sign in"}
                    </Button>
                </form>
            </div>
        </div>
    );

}
