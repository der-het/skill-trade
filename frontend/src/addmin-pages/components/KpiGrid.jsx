import "./KpiGrid.css";

import {
  FaUsers,
  FaBolt,
  FaBrain,
  FaComments,
  FaHandshake,
  FaExclamationTriangle,
} from "react-icons/fa";

function KpiGrid({ dashboardData }) {
  const KPI_DATA = [
    {
      icon: <FaUsers />,
      iconClass: "kpi__icon--primary",
      label: "Total Users",
      value: dashboardData?.totalUsers ?? 0,
      delta: "",
      deltaClass: "",
    },
    {
      icon: <FaBolt />,
      iconClass: "kpi__icon--secondary",
      label: "Total Admins",
      value: dashboardData?.totalAdmins ?? 0,
      delta: "",
      deltaClass: "",
    },
    {
      icon: <FaBrain />,
      iconClass: "kpi__icon--tertiary",
      label: "Pending Onboarding",
      value: dashboardData?.pendingOnboarding ?? 0,
      delta: "",
      deltaClass: "",
    },
    {
      icon: <FaComments />,
      iconClass: "kpi__icon--primary-container",
      label: "Skill Requests",
      value: dashboardData?.totalSkillRequests ?? 0,
      delta: "",
      deltaClass: "",
      highlight: true,
    },
    {
      icon: <FaHandshake />,
      iconClass: "kpi__icon--secondary-container",
      label: "Completed Exchanges",
      value: dashboardData?.completedExchanges ?? 0,
      delta: "",
      deltaClass: "",
    },
    {
      icon: <FaExclamationTriangle />,
      iconClass: "kpi__icon--error",
      label: "Accepted Requests",
      value: dashboardData?.acceptedRequests ?? 0,
      delta: "",
      deltaClass: "",
    },
  ];

  return (
    <div className="kpi-grid">
      {KPI_DATA.map((item) => (
        <div
          key={item.label}
          className={`glass-card kpi-card ${
            item.highlight ? "kpi-card--highlight" : ""
          }`}
        >
          <div className="kpi-card__top">
            <div className={`kpi-card__icon ${item.iconClass}`}>
              {item.icon}
            </div>

            {item.delta && (
              <span className={`kpi-card__delta ${item.deltaClass}`}>
                {item.delta}
              </span>
            )}
          </div>

          <div>
            <p className="kpi-card__label">{item.label}</p>
            <h3 className="kpi-card__value">{item.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}

export default KpiGrid;
