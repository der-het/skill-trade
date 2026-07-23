import { useEffect, useState } from "react";
import "./ADashbord.css";

import { getDashboardStatistics } from "../../API/admin.api";

import ASidebar from "../components/ASidebar";
import ATopBar from "../components/ATopbar";
import KpiGrid from "../components/KpiGrid";
// import UsersTable from "../components/UsersTable";
// import ActivityTimeline from "../components/ActivityTimeline";

function ADashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getDashboardStatistics();

      console.log("Dashboard Response:", response);

      setDashboardData(response.data.data);
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2 style={{ padding: "30px" }}>Loading Dashboard...</h2>;
  }

  return (
    <div className="dashboard">
      <ASidebar />

      <div className="dashboard-content">
        <ATopBar />

        <main className="app-main">
          <div className="dashboard-header">
            <div>
              <h2 className="dashboard-header__title">Dashboard Overview</h2>

              <p className="dashboard-header__subtitle">
                Monitor your community growth and platform health.
              </p>
            </div>

            <div className="dashboard-header__actions">
              {/* <button className="btn btn--outline">Last 30 Days</button> */}

              {/* <button className="btn btn--primary">New Report</button> */}
            </div>
          </div>

          <KpiGrid dashboardData={dashboardData} />

          <div className="bottom-grid">
            {/* <UsersTable /> */}
            {/* <ActivityTimeline /> */}
          </div>
        </main>
      </div>
    </div>
  );
}

export default ADashboard;
