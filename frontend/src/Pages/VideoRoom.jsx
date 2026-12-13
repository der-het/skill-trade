import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getMySessions, completeSession } from "../API/session.api"; // Added completeSession
import { socket } from "../API/socket"; // Added socket
import "./VideoRoom.css";

const VideoRoom = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const apiRef = useRef(null);

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  // Timer States
  const [waitingForPartner, setWaitingForPartner] = useState(true);
  const [timeLeft, setTimeLeft] = useState(null);
  const [sessionEnded, setSessionEnded] = useState(false);

  // Load session & user
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    if (!u) {
      toast.error("Please log in first");
      navigate("/login");
      return;
    }
    setUser(u);

    const fetchSession = async () => {
      try {
        const res = await getMySessions();
        const all = [
          ...res.data.data.invitations,
          ...res.data.data.upcoming,
          ...res.data.data.history,
        ];
        const found = all.find((s) => s._id === sessionId);

        if (!found || found.status !== "accepted") {
          toast.error("Session not found or not accepted.");
          navigate("/sessions");
          return;
        }

        setSession(found);
        setTimeLeft(found.durationMin * 60); // Convert minutes to seconds
      } catch (err) {
        toast.error("Failed to load session");
        navigate("/sessions");
      } finally {
        setLoading(false);
      }
    };
    fetchSession();
  }, [sessionId, navigate]);

  // Handle Socket & Timer
  // Handle Socket & Timer
  // Handle Socket & Timer
  useEffect(() => {
    if (loading || !session || !user) return;

    // 1. Force connect the socket
    socket.connect();

    // 2. Join the video room, passing BOTH sessionId and userId
    socket.emit("joinVideoRoom", {
      sessionId: sessionId,
      userId: user._id,
    });

    // 3. Listen for the event
    const handleStartTimer = () => {
      setWaitingForPartner(false);
      toast.success("Partner joined! Session starting...", { icon: "🚀" });
    };

    socket.on("startSessionTimer", handleStartTimer);

    // Cleanup
    return () => {
      socket.emit("leaveVideoRoom", sessionId);
      socket.off("startSessionTimer", handleStartTimer);
    };
  }, [loading, session, user, sessionId]);

  // The Countdown Timer
  useEffect(() => {
    if (waitingForPartner || timeLeft === null || sessionEnded) return;

    if (timeLeft <= 0) {
      // TIME IS UP - KICK THEM OUT
      setSessionEnded(true);
      if (apiRef.current) {
        apiRef.current.dispose(); // Force close Jitsi
      }
      completeSession(sessionId); // Mark DB as completed
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [waitingForPartner, timeLeft, sessionEnded, sessionId]);

  // Initialize Jitsi
  useEffect(() => {
    if (apiRef.current) return;
    if (loading || !session || !user || !containerRef.current || sessionEnded)
      return;

    const initJitsi = () => {
      const options = {
        roomName: `SkillTrade-${sessionId}`,
        width: "100%",
        height: "100%",
        parentNode: containerRef.current,
        userInfo: { displayName: user.fullName || "User" },
        configOverwrite: {
          prejoinPageEnabled: false,
          disableDeepLinking: true,
        },
        interfaceConfigOverwrite: {
          SHOW_JITSI_WATERMARK: false,
          SHOW_WATERMARK_FOR_GUESTS: false,
          SHOW_BRAND_WATERMARK: false,
          SHOW_POWERED_BY: false,
        },
      };

      apiRef.current = new window.JitsiMeetExternalAPI(
        "jitsi.unredacted.org",
        options,
      );
    };

    if (window.JitsiMeetExternalAPI) {
      initJitsi();
    } else {
      const script = document.createElement("script");
      script.src = "https://jitsi.unredacted.org/external_api.js";
      script.async = true;
      script.onload = initJitsi;
      document.body.appendChild(script);
    }
  }, [loading, session, user, sessionId, sessionEnded]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  if (loading) return <div className="video-loading7">Loading...</div>;
  if (sessionEnded) {
    return (
      <div className="video-loading7" style={{ flexDirection: "column" }}>
        <h1
          style={{ fontSize: "3rem", color: "#e74c3c", marginBottom: "1rem" }}
        >
          Time's Up! ⏰
        </h1>
        <p>Your session has ended.</p>
        <button
          onClick={() => navigate("/sessions")}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "8px",
            background: "var(--primary)",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Back to Sessions
        </button>
      </div>
    );
  }

  return (
    <div className="video-room7">
      <div className="video-header7">
        <div className="video-info7">
          <h2>{session?.title}</h2>
          <p>Duration: {session?.durationMin} minutes</p>
        </div>

        {/* TIMER DISPLAY */}
        <div className="video-actions7">
          {waitingForPartner ? (
            <span className="timer-badge waiting">
              Waiting for partner... ⏳
            </span>
          ) : (
            <span className="timer-badge active">
              ⏱ {formatTime(timeLeft)} left
            </span>
          )}

          <button className="leave-btn7" onClick={() => navigate("/sessions")}>
            Leave
          </button>
        </div>
      </div>

      <div className="video-frame7">
        <div className="skilltrade-brand">
          <img src="/logo.png" alt="SkillTrade" />
        </div>
        <div className="jitsi-container" ref={containerRef} />
      </div>
    </div>
  );
};

export default VideoRoom;
