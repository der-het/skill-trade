import "./ADashbord.css";

import ASidebar from "../components/Asidebar";
import ATopBar from "../components/ATopbar";
import KpiGrid from "../components/KpiGrid";
import UsersTable from "../components/UsersTable";
import ActivityTimeline from "../components/ActivityTimeline";

function ADashboard() {
  return (
    <div className="dashboard">

      <ASidebar />

      <div className="dashboard-content">

        <ATopBar />

        <main className="app-main">

          <div className="dashboard-header">

            <div>
              <h2 className="dashboard-header__title">
                Dashboard Overview
              </h2>

              <p className="dashboard-header__subtitle">
                Monitor your community growth and platform health.
              </p>
            </div>

            <div className="dashboard-header__actions">
              <button className="btn btn--outline">
                Last 30 Days
              </button>

              <button className="btn btn--primary">
                New Report
              </button>
            </div>

          </div>

          <KpiGrid />

          <div className="bottom-grid">
            <UsersTable />
            <ActivityTimeline />
          </div>

        </main>

      </div>

    </div>
  );
}

export default ADashboard;