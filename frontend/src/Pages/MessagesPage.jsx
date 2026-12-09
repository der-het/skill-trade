import { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import ScheduleSessionModal from "../dash-com/ScheduleSessionModal";
import { getCurrentUser } from "../API/auth.api";
import {
  sendMessage,
  getChatHistory,
  getConversations,
} from "../API/message.api";
import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import ShareSkillModal from "../dash-com/ShareSkillModal";
import defaultProfile from "../../public/user-account.svg";
import "./MessagesPage.css";

const MessagesPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isShareSkillOpen, setIsShareSkillOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [myId, setMyId] = useState("");

  const [conversations, setConversations] = useState([]);
  const [activeUserId, setActiveUserId] = useState(null);
  const [activePartner, setActivePartner] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [search, setSearch] = useState("");
  const [loadingList, setLoadingList] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [sending, setSending] = useState(false);

  const chatBodyRef = useRef(null);

  // Load logged-in user (profile + id)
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
  }, []);

  // Load conversation list on mount
  useEffect(() => {
    const load = async () => {
      setLoadingList(true);
      try {
        const res = await getConversations();
        const list = res.data.data || [];
        setConversations(list);
        if (list.length > 0 && !activeUserId) {
          setActiveUserId(list[0].partner._id);
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to load conversations");
      } finally {
        setLoadingList(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load chat whenever active partner changes
  useEffect(() => {
    if (!activeUserId) return;

    const load = async () => {
      setLoadingChat(true);
      try {
        const res = await getChatHistory(activeUserId);
        setActivePartner(res.data.data.partner);
        setMessages(res.data.data.messages);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load chat");
      } finally {
        setLoadingChat(false);
      }
    };
    load();
  }, [activeUserId]);

  // Auto scroll to bottom when messages change
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, loadingChat]);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = newMessage.trim();
    if (!text || !activeUserId || sending) return;

    setSending(true);
    try {
      const res = await sendMessage(activeUserId, text);
      setMessages((prev) => [...prev, res.data.data]);
      setNewMessage("");

      // Update conversation list order in local state
      setConversations((prev) => {
        const updated = prev.map((c) =>
          c.partner._id === activeUserId
            ? {
                ...c,
                lastMessage: text,
                lastMessageAt: new Date().toISOString(),
                lastSender: myId,
              }
            : c,
        );
        const active = updated.find((c) => c.partner._id === activeUserId);
        const others = updated.filter((c) => c.partner._id !== activeUserId);
        return active ? [active, ...others] : updated;
      });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  const profileUrl = (path) => {
    if (!path) return defaultProfile;
    return `http://localhost:5000/${path.replace(/\\/g, "/")}`;
  };

  const formatTime = (iso) => {
    if (!iso) return "";
    const date = new Date(iso);
    const now = new Date();
    const diffMins = (now - date) / (1000 * 60);
    const diffHrs = diffMins / 60;
    const diffDays = diffHrs / 24;

    if (diffMins < 1) return "just now";
    if (diffHrs < 24) {
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    if (diffDays < 7) {
      return date.toLocaleDateString("en-US", { weekday: "short" });
    }
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const filtered = conversations.filter((c) =>
    c.partner.fullName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="dashboard5">
      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
        openShareSkillModal={() => setIsShareSkillOpen(true)}
      />

      <div className="dashboard-main5">
        <Topbar
          openSidebar={() => setSidebarOpen(true)}
          profile={profile}
          showSearch={false}
        />

        <div className={`messages-page5 ${activeUserId ? "showing-chat" : ""}`}>
          {/* ========== Conversation List ========== */}
          <aside className="conversation-list5">
            <div className="conv-search5">
              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="conv-list5">
              {loadingList && <p className="placeholder-text5">Loading...</p>}

              {!loadingList && filtered.length === 0 && (
                <div className="placeholder-text5">
                  <p>No conversations yet.</p>
                  <p style={{ fontSize: "13px", marginTop: "8px" }}>
                    Send a skill request to start a conversation.
                  </p>
                </div>
              )}

              {filtered.map((c) => (
                <button
                  key={c.partner._id}
                  className={`conv-item5 ${
                    activeUserId === c.partner._id ? "active" : ""
                  }`}
                  onClick={() => setActiveUserId(c.partner._id)}
                >
                  <img
                    src={profileUrl(c.partner.profileImage)}
                    alt={c.partner.fullName}
                  />
                  <div className="conv-info5">
                    <div className="conv-info-top5">
                      <h3>{c.partner.fullName}</h3>
                      <span>{formatTime(c.lastMessageAt)}</span>
                    </div>
                    <p>{c.lastMessage}</p>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          {/* ========== Chat Thread ========== */}
          <section className="chat-thread5">
            {!activeUserId ? (
              <div className="placeholder-text5">
                Select a conversation to start chatting
              </div>
            ) : loadingChat || !activePartner ? (
              <div className="placeholder-text5">Loading messages...</div>
            ) : (
              <>
                <div className="chat-header5">
                  <button
                    className="chat-back-btn5"
                    onClick={() => setActiveUserId(null)}
                    aria-label="Back"
                  >
                    ←
                  </button>
                  <img
                    src={profileUrl(activePartner.profileImage)}
                    alt={activePartner.fullName}
                  />
                  <div className="chat-header-info5">
                    <h3>{activePartner.fullName}</h3>
                    <p>Skill Exchange Partner</p>
                  </div>
                  // OLD:
                  <button
                    className="schedule-btn5"
                    onClick={() =>
                      toast.info("Schedule Session feature coming soon!")
                    }
                  >
                    📅 Schedule Session
                  </button>
                  // NEW:
                  <button
                    className="schedule-btn5"
                    onClick={() => setIsScheduleOpen(true)}
                  >
                    📅 Schedule Session
                  </button>
                </div>

                <div className="chat-body5" ref={chatBodyRef}>
                  {messages.length === 0 && (
                    <p className="placeholder-text5">
                      No messages yet. Say hi 👋
                    </p>
                  )}

                  {messages.map((m) => {
                    const isMine = m.sender._id === myId;
                    return (
                      <div
                        key={m._id}
                        className={`chat-bubble5 ${isMine ? "mine" : ""}`}
                      >
                        {!isMine && (
                          <img
                            src={profileUrl(m.sender.profileImage)}
                            alt={m.sender.fullName}
                          />
                        )}
                        <div
                          className={`bubble-content5 ${isMine ? "mine" : ""}`}
                        >
                          <div
                            className={`bubble-text5 ${
                              isMine ? "mine" : "theirs"
                            }`}
                          >
                            {m.text}
                          </div>
                          <span className="bubble-time5">
                            {formatTime(m.createdAt)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form className="chat-input5" onSubmit={handleSend}>
                  <input
                    type="text"
                    placeholder={`Write a message to ${activePartner.fullName}...`}
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    disabled={sending}
                  />
                  <button
                    type="submit"
                    disabled={sending || !newMessage.trim()}
                  >
                    {sending ? "Sending..." : "Send"}
                  </button>
                </form>
              </>
            )}
          </section>
        </div>
      </div>
      <ScheduleSessionModal
        open={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        partner={activePartner}
        onSuccess={() => toast.success("Check Sessions page to view")}
      />
      <ShareSkillModal
        open={isShareSkillOpen}
        onClose={() => setIsShareSkillOpen(false)}
      />
    </div>
  );
};

export default MessagesPage;
