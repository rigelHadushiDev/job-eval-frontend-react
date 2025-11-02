// src/components/PersistLogin.jsx
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import useRefreshToken from "../hooks/useRefreshToken";
import useAuth from "../hooks/useAuth";

/**
 * Works 2 ways:
 *  - <PersistLogin><UserLayout /></PersistLogin>
 *  - <Route element={<PersistLogin />}><Route ... /></Route>
 *
 * Behavior:
 *  - If persist === false -> don't attempt refresh; render immediately.
 *  - If persist === true  -> attempt refresh when no accessToken; show loader while trying.
 */
const PersistLogin = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const refresh = useRefreshToken();
  const { auth, persist } = useAuth(); // persist comes from your AuthContext

  useEffect(() => {
    let isMounted = true;

    const verifyRefreshToken = async () => {
      try {
        await refresh();
      } catch (err) {
        console.error(err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (!persist) {
      setIsLoading(false);
      return;
    }

    if (!auth?.accessToken) {
      verifyRefreshToken();
    } else {
      setIsLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [auth?.accessToken, persist, refresh]);

  if (!persist) {
    return children ? children : <Outlet />;
  }

  if (isLoading) {
    return <p>Loading...</p>;
  }

  return children ? children : <Outlet />;
};

export default PersistLogin;
