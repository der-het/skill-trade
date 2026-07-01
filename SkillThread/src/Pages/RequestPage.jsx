// import React, { useState } from "react";
// import "./RequestPage.css";

// import requestsData from "../data/requests";
// import RequestCard from "../req-com/RequestCard";

// const RequestPage = () => {
//   const [requests, setRequests] = useState(requestsData);
//   const [activeTab, setActiveTab] = useState("pending");
//   const [search, setSearch] = useState("");

//   const handleAccept = (id) => {
//     setRequests((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, status: "accepted" } : item
//       )
//     );
//   };

//   const handleReject = (id) => {
//     setRequests((prev) =>
//       prev.map((item) =>
//         item.id === id ? { ...item, status: "rejected" } : item
//       )
//     );
//   };

//   const filteredRequests = requests.filter((item) => {
//     const matchesStatus = item.status === activeTab;

//     const matchesSearch =
//       item.name.toLowerCase().includes(search.toLowerCase()) ||
//       item.city.toLowerCase().includes(search.toLowerCase()) ||
//       item.teaching.join(" ").toLowerCase().includes(search.toLowerCase()) ||
//       item.learning.join(" ").toLowerCase().includes(search.toLowerCase());

//     return matchesStatus && matchesSearch;
//   });

//   return (
//     <div className="request-page">

//       {/* Header */}
//       <div className="request-header">

//         <div>
//           <h2>Skill Requests</h2>
//           <p>Manage all learning requests received from other users.</p>
//         </div>

//         <input
//           type="text"
//           placeholder="Search by name, city or skill..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="request-search"
//         />

//       </div>

//       {/* Tabs */}

//       <div className="request-tabs">

//         <button
//           className={activeTab === "pending" ? "active" : ""}
//           onClick={() => setActiveTab("pending")}
//         >
//           Pending (
//           {requests.filter((item) => item.status === "pending").length})
//         </button>

//         <button
//           className={activeTab === "accepted" ? "active" : ""}
//           onClick={() => setActiveTab("accepted")}
//         >
//           Accepted (
//           {requests.filter((item) => item.status === "accepted").length})
//         </button>

//         <button
//           className={activeTab === "rejected" ? "active" : ""}
//           onClick={() => setActiveTab("rejected")}
//         >
//           Rejected (
//           {requests.filter((item) => item.status === "rejected").length})
//         </button>

//       </div>

//       {/* Cards */}

//       <div className="request-grid">

//         {filteredRequests.length > 0 ? (
//           filteredRequests.map((request) => (
//             <RequestCard
//               key={request.id}
//               request={request}
//               onAccept={handleAccept}
//               onReject={handleReject}
//             />
//           ))
//         ) : (
//           <div className="empty-request">

//             <img
//               src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
//               alt=""
//             />

//             <h3>No Requests Found</h3>

//             <p>
//               There are currently no requests available in this section.
//             </p>

//           </div>
//         )}

//       </div>

//     </div>
//   );
// };

// export default RequestPage;

import React, { useState } from "react";
import "./RequestPage.css";

import requestsData from "../data/requests";
import RequestCard from "../req-com/RequestCard";
import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import Footer1 from "../Layout/Footer1";

const RequestPage = () => {
  const [requests, setRequests] = useState(requestsData);
  const [activeTab, setActiveTab] = useState("pending");
  const [search, setSearch] = useState("");

  const handleAccept = (id) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "accepted" } : item,
      ),
    );
  };
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const handleReject = (id) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "rejected" } : item,
      ),
    );
  };

  const filteredRequests = requests.filter((item) => {
    const matchesStatus = item.status === activeTab;

    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.city.toLowerCase().includes(search.toLowerCase()) ||
      item.teaching.join(" ").toLowerCase().includes(search.toLowerCase()) ||
      item.learning.join(" ").toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="dashboard-layout1">
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="dashboard-content1">
        {/* Topbar */}
        <Topbar openSidebar={() => setSidebarOpen(true)} />

        {/* Request Page */}
        <div className="request-page">
          {/* Header */}
          <div className="request-header">
            <div>
              <h2>Skill Requests</h2>
              <p>Manage all learning requests received from other users.</p>
            </div>

            <input
              type="text"
              placeholder="Search by name, city or skill..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="request-search"
            />
          </div>

          {/* Tabs */}
          <div className="request-tabs">
            <button
              className={activeTab === "pending" ? "active" : ""}
              onClick={() => setActiveTab("pending")}
            >
              Pending (
              {requests.filter((item) => item.status === "pending").length})
            </button>

            <button
              className={activeTab === "accepted" ? "active" : ""}
              onClick={() => setActiveTab("accepted")}
            >
              Accepted (
              {requests.filter((item) => item.status === "accepted").length})
            </button>

            <button
              className={activeTab === "rejected" ? "active" : ""}
              onClick={() => setActiveTab("rejected")}
            >
              Rejected (
              {requests.filter((item) => item.status === "rejected").length})
            </button>
          </div>

          {/* Cards */}
          <div className="request-grid">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  onAccept={handleAccept}
                  onReject={handleReject}
                />
              ))
            ) : (
              <div className="empty-request">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
                  alt=""
                />

                <h3>No Requests Found</h3>

                <p>
                  There are currently no requests available in this section.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <Footer1 />
      </div>
    </div>
  );
};

export default RequestPage;
