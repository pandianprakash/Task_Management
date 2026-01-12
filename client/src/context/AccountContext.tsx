import { createContext, useState, useContext, useEffect } from "react";
import { ProviderProp } from "@/types";
import { selectCurrentUser } from "features/api/authSlice";
import { useAppSelector } from "hooks/redux";

interface AccountProp {
  hasAccount: boolean;
  changeHasAccount: () => void;
  user: any;
  setUser: React.Dispatch<React.SetStateAction<any>>;
  setHasAccount: React.Dispatch<React.SetStateAction<boolean>>;
}

const AccountContext = createContext<AccountProp>({} as AccountProp);

export const useAccountContext = () => useContext(AccountContext);

export const AccountProvider = ({ children }: ProviderProp) => {
  const [hasAccount, setHasAccount] = useState(false);

  // ✅ pull from redux
  const reduxUser = useAppSelector(selectCurrentUser);

  // ✅ restore from localStorage on init
  const [user, setUser] = useState<any>(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const changeHasAccount = () => setHasAccount((prev) => !prev);

  // ✅ if redux has user, overwrite & persist
  useEffect(() => {
    if (reduxUser) {
      setUser(reduxUser);
      localStorage.setItem("user", JSON.stringify(reduxUser));
    }
  }, [reduxUser]);

  // ✅ whenever user changes manually, keep in localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  return (
    <AccountContext.Provider
      value={{ hasAccount, changeHasAccount, user, setUser, setHasAccount }}
    >
      {children}
    </AccountContext.Provider>
  );
};
