import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

type Errors = {
  email?: string;
  password?: string;
  general?: string;
};

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const [isLoading, setIsLoading] = useState(false);

  function validateEmail(value: string) {
    const cleanEmail = value.trim().toLowerCase();

    if (!cleanEmail) return "البريد الإلكتروني مطلوب";

    if (/[\u0600-\u06FF]/.test(cleanEmail)) {
      return "البريد الإلكتروني لا يجب أن يحتوي على حروف عربية";
    }

    if (/\s/.test(cleanEmail)) {
      return "البريد الإلكتروني لا يجب أن يحتوي على مسافات";
    }

    const emailRegex =
      /^[a-zA-Z0-9](?!.*\.\.)[a-zA-Z0-9._%+-]{1,63}@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

    if (!emailRegex.test(cleanEmail)) {
      return "صيغة البريد الإلكتروني غير صحيحة";
    }

    const allowedDomains = [
      "gmail.com",
      "yahoo.com",
      "hotmail.com",
      "outlook.com",
      "icloud.com",
    ];

    const domain = cleanEmail.split("@")[1];

    if (!allowedDomains.includes(domain)) {
      return "استخدم بريد من Gmail أو Yahoo أو Outlook أو Hotmail أو iCloud";
    }

    return "";
  }

  function validatePassword(value: string) {
    if (!value) return "كلمة المرور مطلوبة";
    return "";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setTouched({
      email: true,
      password: true,
    });

    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    setErrors({
      email: emailError || undefined,
      password: passwordError || undefined,
    });

    if (emailError || passwordError) return;

    setIsLoading(true);

    const success = login(email.trim().toLowerCase(), password);

    if (!success) {
      setErrors({
        general: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
      });

      setIsLoading(false);
      return;
    }

    setErrors({});
    setIsLoading(false);

    navigate("/profile");
  }

  return (
    <section className="mx-auto max-w-md">
      <div className="mb-8 text-center">
        <h1 className="section-title">تسجيل الدخول</h1>

        <p className="mt-2 text-slate-500">أهلاً بعودتك إلى MarketPlace</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="page-card space-y-4 p-6"
        noValidate
      >
        {errors.general && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
            {errors.general}
          </div>
        )}

        <div>
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);

              if (touched.email) {
                setErrors((prev) => ({
                  ...prev,
                  email: validateEmail(e.target.value) || undefined,
                  general: undefined,
                }));
              }
            }}
            onBlur={() =>
              setTouched((prev) => ({
                ...prev,
                email: true,
              }))
            }
            type="email"
            autoComplete="email"
            dir="ltr"
            placeholder="البريد الإلكتروني"
            className={`input-style w-full transition-all ${
              touched.email && errors.email
                ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                : email && !validateEmail(email)
                  ? "border-green-500 focus:ring-4 focus:ring-green-100"
                  : "focus:ring-4 focus:ring-blue-100"
            }`}
          />

          {touched.email && errors.email && (
            <p className="mt-2 text-sm font-bold text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);

              if (touched.password) {
                setErrors((prev) => ({
                  ...prev,
                  password: validatePassword(e.target.value) || undefined,
                  general: undefined,
                }));
              }
            }}
            onBlur={() =>
              setTouched((prev) => ({
                ...prev,
                password: true,
              }))
            }
            type="password"
            autoComplete="current-password"
            placeholder="كلمة المرور"
            className={`input-style w-full transition-all ${
              touched.password && errors.password
                ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                : password
                  ? "border-green-500 focus:ring-4 focus:ring-green-100"
                  : "focus:ring-4 focus:ring-blue-100"
            }`}
          />

          {touched.password && errors.password && (
            <p className="mt-2 text-sm font-bold text-red-600">
              {errors.password}
            </p>
          )}
        </div>

        <button
          disabled={isLoading}
          className="primary-btn w-full disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "جاري تسجيل الدخول..." : "دخول"}
        </button>

        <p className="text-center text-sm text-slate-500">
          ليس لديك حساب؟{" "}
          <Link
            to="/register"
            className="font-bold text-blue-600 hover:underline"
          >
            إنشاء حساب
          </Link>
        </p>
      </form>
    </section>
  );
}
