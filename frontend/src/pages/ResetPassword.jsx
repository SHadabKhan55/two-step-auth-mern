import React, { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const { userId } = location.state || {};

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!newPassword || !confirmPassword) {
      return setError("All fields are required");
    }

    if (newPassword !== confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      const res = await axios.post(
        "http://localhost:500/reset-password",
        {
          userId,
          newPassword,
        }
      );

      if (res.data.success) {
        alert("Password reset successfully");
        navigate("/login");
      }
    } catch (error) {
      setError(
        error.response?.data?.msg || "Something went wrong"
      );
    }
  }

  return (
    <div

    >
      <h2>Reset Password</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(e.target.value)
            }
          />
        </div>

        <br />

        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
          />
        </div>

        <br />

        {error && (
            <p 
            style={{
                color:"red"
            }}
            >
                {error}
            </p>
        )}

        <button type="submit">
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;