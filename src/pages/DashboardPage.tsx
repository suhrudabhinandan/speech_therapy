import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>
      <p style={{ marginTop: 8 }}>
        Welcome, <b>{user?.fullName ?? "Learner"}</b>
      </p>
      <button
        onClick={logout}
        style={{
          marginTop: 16,
          padding: "8px 12px",
          borderRadius: 8,
          border: "1px solid #d1d5db",
          backgroundColor: "#f3f4f6",
          cursor: "pointer",
        }}
      >
        Log out
      </button>
    </div>
  );
};

export default DashboardPage;
