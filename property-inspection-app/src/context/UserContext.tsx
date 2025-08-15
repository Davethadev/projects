import {
  useContext,
  createContext,
  ReactNode,
  useState,
} from "react";

type UserProviderProps = {
  children: ReactNode;
};

type UserContext = {
  isUserInfo: boolean;
  setIsUserInfo: React.Dispatch<React.SetStateAction<boolean>>;
};

const UserContext = createContext({} as UserContext);

export function useGlobalContext() {
  return useContext(UserContext);
}

export function UserProvider({ children }: UserProviderProps) {
  const [isUserInfo, setIsUserInfo] = useState(false);

  return (
    <UserContext.Provider
      value={{
        isUserInfo,
        setIsUserInfo,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
