import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "../context/AuthContext";


const registerSchema = z.object({
  name: z
    .string()
    .transform((val) => val.trim())
    .refine((val) => val.length > 0, { message: "الاسم مطلوب" })
    .refine((val) => val.length >= 3, {
      message: "الاسم يجب أن يكون 3 أحرف على الأقل",
    })
    .refine((val) => val.length <= 20, { message: "الاسم طويل جدًا" })
    .refine((val) => /^[\u0600-\u06FFa-zA-Z\s]+$/.test(val), {
      message: "الاسم يحتوي على رموز غير مسموحة",
    }),

  email: z
    .string()
    .transform((val) => val.trim().toLowerCase())
    .refine((val) => val.length > 0, { message: "البريد الإلكتروني مطلوب" })
    .refine((val) => !/\s/.test(val), {
      message: "البريد الإلكتروني لا يجب أن يحتوي على مسافات",
    })
    .refine((val) => !/[\u0600-\u06FF]/.test(val), {
      message: "البريد الإلكتروني لا يجب أن يحتوي على حروف عربية",
    })
    .refine(
      (val) =>
        /^[a-zA-Z0-9](?!.*\.\.)[a-zA-Z0-9._%+-]{1,63}@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/.test(
          val,
        ),
      { message: "صيغة البريد الإلكتروني غير صحيحة" },
    ),

  password: z
    .string()
    .min(1, "كلمة المرور مطلوبة")
    .min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف")
    .max(30, "كلمة المرور طويلة جدًا")
    .refine((val) => !/\s/.test(val), {
      message: "كلمة المرور لا يجب أن تحتوي على مسافات",
    })
    .refine((val) => /[A-Z]/.test(val), {
      message: "يجب أن تحتوي كلمة المرور على حرف كبير",
    })
    .refine((val) => /[a-z]/.test(val), {
      message: "يجب أن تحتوي كلمة المرور على حرف صغير",
    })
    .refine((val) => /[0-9]/.test(val), {
      message: "يجب أن تحتوي كلمة المرور على رقم",
    })
    .refine((val) => /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(val), {
      message: "يجب أن تحتوي كلمة المرور على رمز خاص",
    }),
});


type RegisterFormData = z.infer<typeof registerSchema>;

export default function Register() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);


  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });


  const passwordValue = watch("password", "");

  const onSubmit = async (data: RegisterFormData) => {
    setServerError(null);

    const result = registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    if (!result.success) {
      setServerError(result.message || "فشل إنشاء الحساب");
      return;
    }

    navigate("/login");
  };

  return (
    <section className="mx-auto max-w-md">
      <div className="mb-8 text-center">
        <h1 className="section-title">إنشاء حساب</h1>
        <p className="mt-2 text-slate-500">أنشئ حسابك وابدأ إضافة الإعلانات</p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="page-card space-y-4 p-6"
        noValidate
      >
        {serverError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
            {serverError}
          </div>
        )}

        {/* حقل الاسم */}
        <div>
          <input
            {...register("name")}
            placeholder="الاسم"
            className={`input-style w-full ${
              errors.name
                ? "border-red-500 focus:border-red-500"
                : passwordValue && !errors.name // تحسين منطق اللون الأخضر
                  ? "border-green-500"
                  : ""
            }`}
          />
          {errors.name && (
            <p className="mt-2 text-sm font-bold text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* حقل البريد الإلكتروني */}
        <div>
          <input
            {...register("email")}
            type="email"
            autoComplete="off"
            dir="ltr"
            placeholder="البريد الإلكتروني"
            className={`input-style w-full ${
              errors.email
                ? "border-red-500 focus:border-red-500"
                : passwordValue && !errors.email
                  ? "border-green-500"
                  : ""
            }`}
          />
          {errors.email && (
            <p className="mt-2 text-sm font-bold text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* حقل كلمة المرور */}
        <div>
          <div className="relative">
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="كلمة المرور"
              className={`input-style w-full ${
                errors.password
                  ? "border-red-500 focus:border-red-500"
                  : passwordValue && !errors.password
                    ? "border-green-500"
                    : ""
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500"
            >
              {showPassword ? "إخفاء" : "إظهار"}
            </button>
          </div>

          {errors.password && (
            <p className="mt-2 text-sm font-bold text-red-600">
              {errors.password.message}
            </p>
          )}

          {/* قائمة شروط كلمة المرور الحية */}
          <div className="mt-3 rounded-xl bg-slate-800 p-3 text-xs text-slate-300">
            <p className="mb-2 font-bold">كلمة المرور يجب أن تحتوي على:</p>
            <ul className="space-y-1">
              <li className={passwordValue.length >= 8 ? "text-green-400" : ""}>
                • 8 أحرف على الأقل
              </li>
              <li
                className={/[A-Z]/.test(passwordValue) ? "text-green-400" : ""}
              >
                • حرف كبير (A-Z)
              </li>
              <li
                className={/[a-z]/.test(passwordValue) ? "text-green-400" : ""}
              >
                • حرف صغير (a-z)
              </li>
              <li
                className={/[0-9]/.test(passwordValue) ? "text-green-400" : ""}
              >
                • رقم (0-9)
              </li>
              <li
                className={
                  /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(passwordValue)
                    ? "text-green-400"
                    : ""
                }
              >
                • رمز خاص (@#$%)
              </li>
            </ul>
          </div>
        </div>

        {/* زر الإرسال مع حالة التحميل المانعة للتكرار */}
        <button
          disabled={!isValid || isSubmitting}
          className="primary-btn w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "جاري إنشاء الحساب..." : "إنشاء حساب"}
        </button>

        <p className="text-center text-sm text-slate-500">
          لديك حساب بالفعل؟{" "}
          <Link to="/login" className="font-bold text-blue-600 hover:underline">
            تسجيل الدخول
          </Link>
        </p>
      </form>
    </section>
  );
}
