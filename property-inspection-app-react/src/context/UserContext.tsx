import {
  useContext,
  createContext,
  ReactNode,
  useState,
  useEffect,
} from "react";

import axios from "axios";

import { useGoogleLogin } from "@react-oauth/google";

type UserProviderProps = {
  children: ReactNode;
};

type User = {
  access_token: string;
};

type UserProfile = {
  name: string;
  given_name: string;
  family_name: string;
  email: string;
  picture: string;
};

type UserContext = {
  googleLogin: () => void;
  profile: UserProfile;
  isUserInfo: boolean;
  setIsUserInfo: React.Dispatch<React.SetStateAction<boolean>>;
  isAdminInfo: boolean;
  setIsAdminInfo: React.Dispatch<React.SetStateAction<boolean>>;
};

const UserContext = createContext({} as UserContext);

export function useGlobalContext() {
  return useContext(UserContext);
}

export function UserProvider({ children }: UserProviderProps) {
  const [isUserInfo, setIsUserInfo] = useState(false);
  const [isAdminInfo, setIsAdminInfo] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    given_name: "",
    family_name: "",
    email: "",
    picture: "",
  });

  const [user, setUser] = useState<User>();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse: any) => {
      console.log(tokenResponse);
      setUser(tokenResponse);
    },
    onError: (errorResponse) => console.log(errorResponse),
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (user) {
        try {
          const response = await axios.get(
            `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${user.access_token}`,
            {
              headers: {
                Authorization: `Bearer ${user.access_token}`,
                Accept: "application/json",
              },
            }
          );
          console.log(response.data);
          setProfile(response.data);
          window.location.href = "/home";
        } catch (error) {
          console.log(error);
        }
      }
    };

    fetchUserProfile();
  }, [user]);

  return (
    <UserContext.Provider
      value={{
        profile,
        googleLogin,
        isUserInfo,
        setIsUserInfo,
        isAdminInfo,
        setIsAdminInfo,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
