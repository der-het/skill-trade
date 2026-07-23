import { useState, useEffect } from "react";
import { getCurrentUser } from "../API/auth.api";
import "./RequestPage.css";
import ShareSkillModal from "../dash-com/ShareSkillModal";
import {
  getReceivedRequests,
  getSentRequests,
  acceptSkillRequest,
  rejectSkillRequest,
  cancelSkillRequest,
  getContactDetails,
  completeSkillExchange,
} from "../API/request.api";

import { toast } from "react-toastify";
import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import RequestCard from "../req-com/RequestCard";
import Footer1 from "../Layout/Footer1";

const RequestPage = () => {
  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [requestType, setRequestType] = useState("received");
  const [activeTab, setActiveTab] = useState("pending");
  const [search, setSearch] = useState("");
  const [isShareSkillOpen, setIsShareSkillOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchRequests = async () => {
    try {
      const response =
        requestType === "received"
          ? await getReceivedRequests()
          : await getSentRequests();

      console.log("Request Type:", requestType);
      console.log("Requests:", response.data.data);
      setRequests(response.data.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load requests.");
    }
  };

  const handleAccept = async (id) => {
    try {
      await acceptSkillRequest(id);

      toast.success("Request Accepted");

      fetchRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectSkillRequest(id);

      toast.success("Request Rejected");

      fetchRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };
  const handleWhatsapp = async (id) => {
    try {
      const response = await getContactDetails(id);

      const whatsappLink = response.data.data.whatsappLink;

      window.open(whatsappLink, "_blank");
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Unable to open WhatsApp.");
    }
  };

  const handleCancel = async (id) => {
    try {
      await cancelSkillRequest(id);

      toast.success("Request Cancelled");

      fetchRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed");
    }
  };

  const handleComplete = async (id) => {
    try {
      await completeSkillExchange(id);

      toast.success("Skill Exchange Completed 🎉");

      fetchRequests();
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Failed to complete skill exchange.",
      );
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getCurrentUser();
        setProfile(response.data.user);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProfile();
    fetchRequests();
  }, [requestType]);

  const filteredRequests = requests.filter((item) => {
    const user =
      requestType === "received" ? item.sender || {} : item.receiver || {};
    console.log("Request Type:", requestType);

    console.log("User:", user);
    const matchesStatus = item.status.toLowerCase() === activeTab.toLowerCase();

    const matchesSearch =
      (user.fullName || "").toLowerCase().includes(search.toLowerCase()) ||
      (user.city || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.teachSkill || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.learnSkill || "").toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  return (
    <div className="dashboard-layout1">
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
        openShareSkillModal={() => setIsShareSkillOpen(true)}
      />

      <div className="dashboard-content1">
        <Topbar
          openSidebar={() => setSidebarOpen(true)}
          profile={profile}
          showSearch={false}
        />

        <div className="request-page">
          <div className="request-header">
            <div>
              <h2>Skill Requests</h2>

              <p>Manage all learning requests received from other users.</p>
            </div>
          </div>
          <div className="request-type-tabs">
            <button
              className={requestType === "received" ? "active" : ""}
              onClick={() => setRequestType("received")}
            >
              📥 Received
            </button>

            <button
              className={requestType === "sent" ? "active" : ""}
              onClick={() => setRequestType("sent")}
            >
              📤 Sent
            </button>
          </div>

          <div className="request-tabs">
            <button
              className={activeTab === "pending" ? "active" : ""}
              onClick={() => setActiveTab("pending")}
            >
              Pending (
              {requests.filter((item) => item.status === "Pending").length})
            </button>

            <button
              className={activeTab === "accepted" ? "active" : ""}
              onClick={() => setActiveTab("accepted")}
            >
              Accepted (
              {requests.filter((item) => item.status === "Accepted").length})
            </button>

            <button
              className={activeTab === "rejected" ? "active" : ""}
              onClick={() => setActiveTab("rejected")}
            >
              Rejected (
              {requests.filter((item) => item.status === "Rejected").length})
            </button>
          </div>

          <div className="request-grid">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <RequestCard
                  key={request._id}
                  request={request}
                  requestType={requestType}
                  onAccept={handleAccept}
                  onReject={handleReject}
                  onWhatsapp={handleWhatsapp}
                  onCancel={handleCancel}
                  onComplete={handleComplete}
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

        <Footer1 />
        <ShareSkillModal
          open={isShareSkillOpen}
          onClose={() => setIsShareSkillOpen(false)}
        />
      </div>
    </div>
  );
};

export default RequestPage;
