import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { getCurrentUser } from "../API/auth.api";
import { useNavigate } from "react-router-dom";
import {
  getMySessions,
  acceptSession,
  declineSession,
  cancelSession,
} from "../API/session.api";
import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import ShareSkillModal from "../dash-com/ShareSkillModal";
import "./SessionsPage.css";

const SessionsPage = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isShareSkillOpen, setIsShareSkillOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [myId, setMyId] = useState("");
  const [tab, setTab] = useState("upcoming");
  const [data, setData] = useState({
    invitations: [],
    upcoming: [],
    history: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchSessions = async () => {
    try {
      const res = await getMySessions();
      setData(res.data.data);
    } catch (err) {
      toast.error("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user?._id) setMyId(user._id);

    const fetchProfile = async () => {
      try {
        const res = await getCurrentUser();
        setProfile(res.data.user);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
    fetchSessions();
  }, []);

  const handleAccept = async (id) => {
    try {
      await acceptSession(id);
      toast.success("Session accepted");
      fetchSessions();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to accept");
    }
  };

  const handleDecline = async (id) => {
    try {
      await declineSession(id);
      toast.info("Session declined");
      fetchSessions();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to decline");
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this session?")) return;
    try {
      await cancelSession(id);
      toast.info("Session cancelled");
      fetchSessions();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel");
    }
  };

  const profileUrl = (path) => {
    if (!path) return "https://i.pravatar.cc/150?img=12";
    return `http://localhost:5000/${path.replace(/\\/g, "/")}`;
  };

  const formatDateTime = (iso) => {
    const d = new Date(iso);
    return d.toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const list = data[tab] || [];

  return (
    <div className="dashboard6">
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
        openShareSkillModal={() => setIsShareSkillOpen(true)}
      />

      <div className="dashboard-main6">
        <Topbar
          openSidebar={() => setSidebarOpen(true)}
          profile={profile}
          showSearch={false}
        />

        <div className="sessions-page6">
          <div className="sessions-header6">
            <h1>Skill Sessions</h1>
            <p>Your scheduled peer-to-peer learning sessions.</p>
          </div>

          <div className="sessions-tabs6">
            <button
              className={tab === "upcoming" ? "active" : ""}
              onClick={() => setTab("upcoming")}
            >
              Upcoming ({data.upcoming.length})
            </button>
            <button
              className={tab === "invitations" ? "active" : ""}
              onClick={() => setTab("invitations")}
            >
              Invitations ({data.invitations.length})
            </button>
            <button
              className={tab === "history" ? "active" : ""}
              onClick={() => setTab("history")}
            >
              History ({data.history.length})
            </button>
          </div>

          {loading ? (
            <p className="sessions-empty6">Loading...</p>
          ) : list.length === 0 ? (
            <p className="sessions-empty6">
              {tab === "upcoming" && "No upcoming sessions scheduled."}
              {tab === "invitations" && "No pending invitations."}
              {tab === "history" && "No past sessions yet."}
            </p>
          ) : (
            <div className="sessions-list6">
              {list.map((s) => {
                const partner = s.sender._id === myId ? s.receiver : s.sender;
                const isInvitee = s.receiver._id === myId;

                return (
                  <div key={s._id} className="session-card6">
                    <div className="session-top6">
                      <img
                        src={profileUrl(partner.profileImage)}
                        alt={partner.fullName}
                      />
                      <div className="session-info6">
                        <h3>{s.title}</h3>
                        <p>with {partner.fullName}</p>
                      </div>
                      <span className={`session-status6 ${s.status}`}>
                        {s.status}
                      </span>
                    </div>

                    <div className="session-meta6">
                      <span>📅 {formatDateTime(s.scheduledAt)}</span>
                      <span>⏱ {s.durationMin} min</span>
                    </div>

                    {s.note && <p className="session-note6">"{s.note}"</p>}

                    <div className="session-actions6">
                      {s.status === "invited" && isInvitee && (
                        <>
                          <button
                            className="btn-accept6"
                            onClick={() => handleAccept(s._id)}
                          >
                            Accept
                          </button>
                          <button
                            className="btn-decline6"
                            onClick={() => handleDecline(s._id)}
                          >
                            Decline
                          </button>
                        </>
                      )}

                      {["invited", "accepted"].includes(s.status) && (
                        <button
                          className="btn-cancel6"
                          onClick={() => handleCancel(s._id)}
                        >
                          Cancel
                        </button>
                      )}

                      {s.status === "accepted" && (
                        <button
                          className="btn-join6"
                          onClick={() => navigate(`/video/${s._id}`)}
                        >
                          Join
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <ShareSkillModal
        open={isShareSkillOpen}
        onClose={() => setIsShareSkillOpen(false)}
      />
    </div>
  );
};

export default SessionsPage;
