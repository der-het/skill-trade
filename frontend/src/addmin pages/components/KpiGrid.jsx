import "./KpiGrid.css";

import {
  FaUsers,
  FaBolt,
  FaBrain,
  FaComments,
  FaHandshake,
  FaExclamationTriangle,
} from "react-icons/fa";

const KPI_DATA = [
  {
    icon: <FaUsers />,
    iconClass: "kpi__icon--primary",
    label: "Total Users",
    value: "24,592",
    delta: "+12%",
    deltaClass: "kpi__delta--up",
  },
  {
    icon: <FaBolt />,
    iconClass: "kpi__icon--secondary",
    label: "Active Users",
    value: "8,421",
    delta: "+5.2%",
    deltaClass: "kpi__delta--up",
  },
  {
    icon: <FaBrain />,
    iconClass: "kpi__icon--tertiary",
    label: "Total Skills",
    value: "1,204",
    delta: "+8%",
    deltaClass: "kpi__delta--up",
  },
  {
    icon: <FaComments />,
    iconClass: "kpi__icon--primary-container",
    label: "Skill Requests",
    value: "342",
    delta: "-2%",
    deltaClass: "kpi__delta--down",
    highlight: true,
  },
  {
    icon: <FaHandshake />,
    iconClass: "kpi__icon--secondary-container",
    label: "Completed Exchanges",
    value: "12,840",
    delta: "+18%",
    deltaClass: "kpi__delta--up",
  },
  {
    icon: <FaExclamationTriangle />,
    iconClass: "kpi__icon--error",
    label: "Reported Users",
    value: "14",
    delta: "0.02%",
    deltaClass: "kpi__delta--neutral",
  },
];

function KpiGrid() {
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

            <span className={`kpi-card__delta ${item.deltaClass}`}>
              {item.delta}
            </span>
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