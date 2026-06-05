import { createContext, useContext, useState } from "react";

type User = {
  name: string;
  email: string;
  password: string;
};

type RegisterResult = {
  success: boolean;
  message?: string;
};

type AuthContextType = {
  user: User | null;
  users: User[];
  isLoggedIn: boolean;
  register: (user: User) => RegisterResult;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

function getUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem("users") || "[]");
  } catch {
    localStorage.removeItem("users");
    return [];
  }
}
function isValidEmail(email: string) {
  const cleanEmail = email.trim().toLowerCase();

  // منع العربي
  if (/[\u0600-\u06FF]/.test(cleanEmail)) {
    return false;
  }

  // منع المسافات
  if (/\s/.test(cleanEmail)) {
    return false;
  }

  // التأكد من شكل الإيميل
  const emailRegex =
    /^[a-zA-Z0-9](?!.*\.\.)[a-zA-Z0-9._%+-]{1,63}@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

  if (!emailRegex.test(cleanEmail)) {
    return false;
  }

  // السماح فقط بالدومينات الحقيقية
  const allowedDomains = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com",
    "icloud.com",
  ];

  const domain = cleanEmail.split("@")[1];

  return allowedDomains.includes(domain);
}
function isValidPassword(password: string) {
  return (
    password.length >= 8 &&
    password.length <= 30 &&
    !/\s/.test(password) &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password)
  );
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => getUsers());

  const [user, setUser] = useState<User | null>(() => {
    try {
      return JSON.parse(localStorage.getItem("currentUser") || "null");
    } catch {
      localStorage.removeItem("currentUser");
      return null;
    }
  });

  function register(newUser: User): RegisterResult {
    const cleanUser: User = {
      name: newUser.name.trim(),
      email: newUser.email.trim().toLowerCase(),
      password: newUser.password,
    };

    if (cleanUser.name.length < 3) {
      return { success: false, message: "الاسم يجب أن يكون 3 أحرف على الأقل" };
    }

    if (!isValidEmail(cleanUser.email)) {
      return { success: false, message: "البريد الإلكتروني غير صحيح" };
    }

    if (!isValidPassword(cleanUser.password)) {
      return { success: false, message: "كلمة المرور غير قوية" };
    }

    const allUsers = getUsers();

    const emailExists = allUsers.some(
      (user) => user.email.toLowerCase() === cleanUser.email,
    );

    if (emailExists) {
      return { success: false, message: "هذا البريد مسجل بالفعل" };
    }

    const updatedUsers = [...allUsers, cleanUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);

    return { success: true };
  }

  function login(email: string, password: string) {
    const cleanEmail = email.trim().toLowerCase();

    if (!isValidEmail(cleanEmail)) return false;
    if (!isValidPassword(password)) return false;

    const foundUser = getUsers().find(
      (user) =>
        user.email.toLowerCase() === cleanEmail && user.password === password,
    );

    if (!foundUser) return false;

    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    setUser(foundUser);

    return true;
  }

  function logout() {
    localStorage.removeItem("currentUser");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        isLoggedIn: Boolean(user),
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
