import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom"; // ADDED useParams
import { toast } from "react-toastify";
import { socket } from "../API/socket";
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

const getSafeUserFromStorage = () => {
  try {
    const raw = localStorage.getItem("user");
    if (!raw || raw === "undefined" || raw === "null") return null;
    return JSON.parse(raw);
  } catch (err) {
    return null;
  }
};

const MessagesPage = () => {
  const navigate = useNavigate();
  const { userId } = useParams(); // Gets userId from URL if it exists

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
  const activeChatIdRef = useRef(null);

  // Check Auth & Load User
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please log in to view messages");
      navigate("/login");
      return;
    }

    const user = getSafeUserFromStorage();
    if (user?._id) setMyId(user._id);

    const fetchProfile = async () => {
      try {
        const res = await getCurrentUser();
        setProfile(res.data.user);
        if (!myId && res.data.user?._id) {
          setMyId(res.data.user._id);
        }
      } catch (err) {
        console.error("Profile error:", err);
      }
    };
    fetchProfile();
  }, [navigate]);

  // Load conversation list
  useEffect(() => {
    const load = async () => {
      setLoadingList(true);
      try {
        const res = await getConversations();
        const list = res.data.data || [];
        setConversations(list);

        // If URL has userId, open that chat. Otherwise open the first chat in the list.
        if (userId) {
          setActiveUserId(userId);
        } else if (list.length > 0 && !activeUserId && list[0]?.partner?._id) {
          setActiveUserId(list[0].partner._id);
        }
      } catch (err) {
        console.error("Conversations error:", err);
      } finally {
        setLoadingList(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]); // Re-run if userId in URL changes

  // Load chat
  useEffect(() => {
    if (!activeUserId) return;

    activeChatIdRef.current = activeUserId;

    const load = async () => {
      setLoadingChat(true);
      try {
        const res = await getChatHistory(activeUserId);
        setActivePartner(res.data.data?.partner || null);
        setMessages(res.data.data?.messages || []);
      } catch (err) {
        console.error("Chat history error:", err);
      } finally {
        setLoadingChat(false);
      }
    };
    load();
  }, [activeUserId]);

  // Socket Real-time
  useEffect(() => {
    if (!myId) return;

    socket.connect();
    socket.emit("joinRoom", myId);

    const handleNewMessage = (newMsg) => {
      if (activeChatIdRef.current === newMsg?.sender?._id) {
        setMessages((prev) => [...prev, newMsg]);
      }

      setConversations((prev) => {
        const existingConv = prev.find(
          (c) => c.partner?._id === newMsg?.sender?._id,
        );

        if (existingConv) {
          const updated = prev.map((c) =>
            c.partner?._id === newMsg?.sender?._id
              ? {
                  ...c,
                  lastMessage: newMsg.text,
                  lastMessageAt: newMsg.createdAt,
                }
              : c,
          );
          const active = updated.find(
            (c) => c.partner?._id === newMsg?.sender?._id,
          );
          const others = updated.filter(
            (c) => c.partner?._id !== newMsg?.sender?._id,
          );
          return [active, ...others];
        } else {
          getConversations().then((res) => setConversations(res.data.data));
          return prev;
        }
      });
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.disconnect();
    };
  }, [myId]);

  // Auto scroll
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

      // If it's a new chat (not in the sidebar yet), reload the conversation list
      if (!conversations.find((c) => c.partner?._id === activeUserId)) {
        const convRes = await getConversations();
        setConversations(convRes.data.data);
      } else {
        setConversations((prev) => {
          const updated = prev.map((c) =>
            c.partner?._id === activeUserId
              ? {
                  ...c,
                  lastMessage: text,
                  lastMessageAt: new Date().toISOString(),
                  lastSender: myId,
                }
              : c,
          );
          const active = updated.find((c) => c.partner?._id === activeUserId);
          const others = updated.filter((c) => c.partner?._id !== activeUserId);
          return active ? [active, ...others] : updated;
        });
      }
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
    c.partner?.fullName?.toLowerCase().includes(search.toLowerCase()),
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
                    Go to a user's profile or request page to start a chat.
                  </p>
                </div>
              )}

              {filtered.map((c) => (
                <button
                  key={c.partner?._id}
                  className={`conv-item5 ${
                    activeUserId === c.partner?._id ? "active" : ""
                  }`}
                  onClick={() => setActiveUserId(c.partner?._id)}
                >
                  <img
                    src={profileUrl(c.partner?.profileImage)}
                    alt={c.partner?.fullName || "User"}
                  />
                  <div className="conv-info5">
                    <div className="conv-info-top5">
                      <h3>{c.partner?.fullName || "Unknown User"}</h3>
                      <span>{formatTime(c.lastMessageAt)}</span>
                    </div>
                    <p>{c.lastMessage}</p>
                  </div>
                </button>
              ))}
            </div>
          </aside>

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
                    src={profileUrl(activePartner?.profileImage)}
                    alt={activePartner?.fullName || "User"}
                  />
                  <div className="chat-header-info5">
                    <h3>{activePartner?.fullName}</h3>
                    <p>Skill Exchange Partner</p>
                  </div>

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
                    const isMine = m.sender?._id === myId;
                    return (
                      <div
                        key={m._id}
                        className={`chat-bubble5 ${isMine ? "mine" : ""}`}
                      >
                        {!isMine && (
                          <img
                            src={profileUrl(m.sender?.profileImage)}
                            alt={m.sender?.fullName || "User"}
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
                    placeholder={`Write a message to ${activePartner?.fullName}...`}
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
