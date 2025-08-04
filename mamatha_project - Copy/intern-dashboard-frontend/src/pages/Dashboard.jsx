import React, { useEffect, useState } from "react";
import axios from "axios";
import Rewards from "../components/Rewards.jsx";

const Dashboard = () => {
  const [intern, setIntern] = useState(null);

  useEffect(() => {
    const fetchIntern = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/intern");
        setIntern(res.data);
      } catch (error) {
        console.error("Error fetching intern data:", error);
      }
    };
    fetchIntern();
  }, []);

  return (
    <div className="container">
      <h2>Welcome to Your Dashboard</h2>
      {intern ? (
        <>
          <p><strong>Name:</strong> {intern.name}</p>
          <p><strong>Referral Code:</strong> {intern.referralCode}</p>
          <p><strong>Total Donations:</strong> ₹{intern.donations}</p>
          <Rewards />
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Dashboard;
