import axios from "../api/axios";
import useAuth from "./useAuth";
import DecodeJwtPayload from "../utils/decodeJwtPayload";

const useRefreshToken = () => {
  const { setAuth } = useAuth();

  const refresh = async () => {
    const response = await axios.post(
      "/refresh",
      {},
      {
        withCredentials: true,
      }
    );

    const { accessToken, userId, role } = response?.data || {};

    // Decode token to get username (sub field in JWT)
    const payload = DecodeJwtPayload(accessToken);
    const username = payload?.sub;

    // Use userId and role from response, or fallback to token payload if not in response
    const finalUserId = userId ?? payload?.userId;
    const finalRole = role ?? payload?.role;

    setAuth({
      accessToken,
      userId: finalUserId,
      role: finalRole,
      username: username,
    });

    return accessToken;
  };

  return refresh;
};

export default useRefreshToken;
