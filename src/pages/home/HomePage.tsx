import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import Loading from "../common/loading/Loading";
import { fetchCurrentUser, logoutUser } from "../../features/auth/authThunks";
import { Button } from "@mui/material";

function HomePage() {
  const dispatch = useAppDispatch();
  const { user, loading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      dispatch(fetchCurrentUser());
    }
  }, [user, dispatch]);

  useEffect(() => {
    if (user) {
      console.log("User Info:", user);
    }
  }, [user]);

  if (loading) return <Loading />;

  const handleLogout = () => {
    dispatch(logoutUser()).then(() => {
      const redirectUri = encodeURIComponent(window.location.origin);
      window.location.href = `http://authcenter.madhusudan.space:5000/auth?redirect=${redirectUri}`;
    });
  };

  return (
    <div>
      <Button variant="contained" color="primary" onClick={handleLogout}>
        Logout
      </Button>
      <h1>User details</h1>
      {user ? (
        <div>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>ID:</strong> {user.id}
          </p>
          <p>
            <strong>Domain:</strong> {user.application}
          </p>
          <p>
            <strong>Role:</strong> {user.role}
          </p>
        </div>
      ) : (
        <p>No user info found.</p>
      )}
    </div>
  );
}

export default HomePage;
