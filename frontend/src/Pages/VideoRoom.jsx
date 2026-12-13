import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getMySessions } from "../API/session.api";
import "./VideoRoom.css";

const VideoRoom = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const apiRef = useRef(null);

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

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

        if (!found) {
          toast.error("Session not found");
          navigate("/sessions");
          return;
        }

        if (found.status !== "accepted") {
          toast.error("Session must be accepted before joining");
          navigate("/sessions");
          return;
        }

        setSession(found);
      } catch (err) {
        toast.error("Failed to load session");
        navigate("/sessions");
      } finally {
        setLoading(false);
      }
    };
    fetchSession();
  }, [sessionId, navigate]);

  useEffect(() => {
    if (apiRef.current) return;
    if (loading || !session || !user || !containerRef.current) return;

    const initJitsi = () => {
      const options = {
        roomName: `SkillTrade-${sessionId}`,
        width: "100%",
        height: "100%",
        parentNode: containerRef.current,
        userInfo: { displayName: user.fullName || "User" },
        configOverwrite: {
          prejoinPageEnabled: false,
          startWithAudioMuted: false,
          startWithVideoMuted: false,
          disableDeepLinking: true,
          // Extra attempts to disable watermark (may work on some servers)
          hideConferenceSubject: false,
          brandingRoomAlias: null,
        },
        interfaceConfigOverwrite: {
          // All 4 watermark-related flags
          SHOW_JITSI_WATERMARK: false,
          SHOW_WATERMARK_FOR_GUESTS: false,
          SHOW_BRAND_WATERMARK: false,
          SHOW_POWERED_BY: false,
          DEFAULT_BACKGROUND: "#1a1a1a",
          TOOLBAR_BUTTONS: [
            "microphone",
            "camera",
            "desktop",
            "fullscreen",
            "hangup",
            "chat",
            "settings",
            "raisehand",
            "tileview",
          ],
        },
      };

      apiRef.current = new window.JitsiMeetExternalAPI(
        "jitsi.unredacted.org",
        options,
      );

      apiRef.current.addEventListener("readyToClose", () => {
        navigate("/sessions");
      });
    };

    if (window.JitsiMeetExternalAPI) {
      initJitsi();
    } else {
      const script = document.createElement("script");
      script.src = "https://jitsi.unredacted.org/external_api.js";
      script.async = true;
      script.onload = initJitsi;
      script.onerror = () => {
        toast.error(
          "Video server unreachable. Try the ↗ button to open in a new tab.",
        );
      };
      document.body.appendChild(script);
    }

    return () => {
      if (apiRef.current) {
        try {
          apiRef.current.dispose();
        } catch (e) {
          // ignore
        }
        apiRef.current = null;
      }
    };
  }, [loading, session, user, sessionId, navigate]);

  const handleLeave = () => {
    if (apiRef.current) {
      try {
        apiRef.current.dispose();
      } catch (e) {
        // ignore
      }
    }
    navigate("/sessions");
  };

  if (loading) {
    return (
      <div className="video-loading7">
        <p>Loading video call...</p>
      </div>
    );
  }

  if (!session) return null;

  const partner =
    session.sender._id === user?._id ? session.receiver : session.sender;

  return (
    <div className="video-room7">
      <div className="video-header7">
        <div className="video-info7">
          <h2>{session.title}</h2>
          <p>with {partner?.fullName}</p>
        </div>
        <div className="video-actions7">
          <a
            href={`https://jitsi.unredacted.org/SkillTrade-${sessionId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="external-link7"
            title="Open in new tab (fallback)"
          >
            ↗
          </a>
          <button className="leave-btn7" onClick={handleLeave}>
            Leave Call
          </button>
        </div>
      </div>

      <div className="video-frame7">
        {/* Top-left: SkillTrade branding */}
        <div className="skilltrade-brand">
          <img src="../../public/logo.png" alt="SkillTrade" />
        </div>

        {/* Jitsi iframe renders here */}
        <div className="jitsi-container" ref={containerRef} />

        {/* Bottom-left: cover Jitsi watermark */}
        <div className="watermark-cover" aria-hidden="true" />
      </div>
    </div>
  );
};

export default VideoRoom;
