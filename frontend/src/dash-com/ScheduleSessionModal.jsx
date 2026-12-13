import { useState } from "react";
import { toast } from "react-toastify";
import { createSession } from "../API/session.api";
import "./ScheduleSessionModal.css";

const ScheduleSessionModal = ({ open, onClose, partner, onSuccess }) => {
  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    durationMin: 1,
    note: "",
  });
  const [loading, setLoading] = useState(false);

  if (!open || !partner) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.date || !form.time) {
      toast.warning("Please fill in title, date and time.");
      return;
    }

    try {
      setLoading(true);

      const scheduledAt = new Date(`${form.date}T${form.time}`).toISOString();

      await createSession({
        receiverId: partner._id,
        title: form.title.trim(),
        scheduledAt,
        durationMin: Number(form.durationMin),
        note: form.note.trim(),
      });

      toast.success("Session invitation sent!");
      setForm({ title: "", date: "", time: "", durationMin: 30, note: "" });

      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to schedule session");
    } finally {
      setLoading(false);
    }
  };

  const profileUrl = (path) => {
    if (!path) return "https://i.pravatar.cc/150?img=12";
    return `http://localhost:5000/${path.replace(/\\/g, "/")}`;
  };

  return (
    <div className="schedule-overlay6" onClick={onClose}>
      <div className="schedule-modal6" onClick={(e) => e.stopPropagation()}>
        <div className="schedule-header6">
          <h2>Schedule a Session</h2>
          <button className="schedule-close6" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Partner row */}
        <div className="schedule-partner6">
          <img src={profileUrl(partner.profileImage)} alt={partner.fullName} />
          <div>
            <h3>{partner.fullName}</h3>
            <p>Skill exchange partner</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="schedule-form6">
          <label>Session title</label>
          <input
            type="text"
            name="title"
            placeholder="e.g. React Hooks deep dive"
            value={form.title}
            onChange={handleChange}
            required
          />

          <div className="schedule-row6">
            <div>
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label>Time</label>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <label>Duration</label>
          <select
            name="durationMin"
            value={form.durationMin}
            onChange={handleChange}
          >
            <option value={1}>1 minutes</option>
            <option value={15}>15 minutes</option>
            <option value={30}>30 minutes</option>
            <option value={45}>45 minutes</option>
            <option value={60}>60 minutes</option>
          </select>

          <label>Note (optional)</label>
          <textarea
            name="note"
            rows={3}
            placeholder="Topics, questions, links..."
            value={form.note}
            onChange={handleChange}
          />

          <div className="schedule-actions6">
            <button
              type="button"
              className="cancel6"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button type="submit" className="submit6" disabled={loading}>
              {loading ? "Sending..." : "Send Invitation"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleSessionModal;
