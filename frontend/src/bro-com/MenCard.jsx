// import React from "react";
// import "./MenCard.css";

// import {
//   FaTimes,
//   FaHeart,
//   FaBookmark,
//   FaMapMarkerAlt,
//   FaCheckCircle,
// } from "react-icons/fa";

// const MenCard = ({
//   mentor,
//   onSkip,
//   onApprove,
//   onSave,
// }) => {
//   return (
//     <div className="mentor-card">

//       {/* ================= IMAGE ================= */}

//       <div className="mentor-image">

//         <img
//           src={mentor.image}
//           alt={mentor.name}
//         />

//         {/* Dark Gradient */}

//         <div className="mentor-overlay1">

//           {/* Left */}

//           <div className="mentor-details1">

//             <h2>

//               {mentor.name}

//               <FaCheckCircle className="verify-icon"/>

//             </h2>

//             <p>

//               <FaMapMarkerAlt />

//               {mentor.city}

//               <span className="dot">•</span>

//               {mentor.level}

//             </p>

//           </div>

//           {/* Match Badge */}

//           <div className="match-badge1">

//             <span>MATCH</span>

//             <h3>{mentor.match}%</h3>

//           </div>

//         </div>

//       </div>

//       {/* ================= BODY ================= */}

//       <div className="mentor-body">

//         {/* Teaching */}

//         <div className="skill-wrapper1">

//           <div className="skill-column1">

//             <h4>TEACHING</h4>

//             <div className="skill-tags1">

//               {mentor.teaching.map((item, index) => (

//                 <span key={index}>
//                   {item}
//                 </span>

//               ))}

//             </div>

//           </div>

//           {/* Learning */}

//           <div className="skill-column">

//             <h4 className="name1">LEARNING</h4>

//             <div className="skill-tags1">

//               {mentor.learning.map((item, index) => (

//                 <span key={index}>
//                   {item}
//                 </span>

//               ))}

//             </div>

//           </div>

//         </div>

//                 {/* ================= ACTION BUTTONS ================= */}

//         <div className="mentor-actions">

//           <button
//             className="skip-btn"
//             onClick={onSkip}
//             title="Skip"
//           >
//             <FaTimes />
//           </button>

//           <button
//             className="save-btn"
//             onClick={onSave}
//             title="Save"
//           >
//             <FaBookmark />
//           </button>

//           <button
//             className="like-btn"
//             onClick={onApprove}
//             title="Add to Favorites"
//           >
//             <FaHeart />
//           </button>

//         </div>

//       </div>

//       {/* ================= BOTTOM TEXT ================= */}

//       <p className="mentor-footer">
//         Swipe right to  a Favorites , left to skip
//       </p>

//     </div>
//   );
// };

// export default MenCard;

import React from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import "./MenCard.css";

import {
  FaTimes,
  FaHeart,
  FaBookmark,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

const MenCard = ({
  mentor,
  onSkip,
  onApprove,
  onSave,
  onSwipeRight,
  onSwipeLeft,
}) => {
  const x = useMotionValue(0);

  const rotate = useTransform(x, [-250, 250], [-18, 18]);

  const opacity = useTransform(x, [-250, 0, 250], [0.5, 1, 0.5]);

  const handleDragEnd = (event, info) => {
    if (info.offset.x > 150) {
      onSwipeRight();
    } else if (info.offset.x < -150) {
      onSwipeLeft();
    }
  };

  return (
    <motion.div
      className="mentor-card"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.25}
      style={{
        x,
        rotate,
        opacity,
        cursor: "grab",
      }}
      whileTap={{ cursor: "grabbing", scale: 1.02 }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 25,
      }}
      onDragEnd={handleDragEnd}
    >
      {/* IMAGE */}

      <div className="mentor-image">
        <img src={mentor.image} alt={mentor.name} />

        <div className="mentor-overlay1">
          <div className="mentor-details1">
            <h2>
              {mentor.name}
              <FaCheckCircle className="verify-icon" />
            </h2>

            <p>
              <FaMapMarkerAlt />
              {mentor.city}
              <span className="dot">•</span>
              {mentor.level}
            </p>
          </div>

          <div className="match-badge1">
            <span>MATCH</span>
            <h3>{mentor.match}%</h3>
          </div>
        </div>
      </div>

      {/* BODY */}

      <div className="mentor-body">
        <div className="skill-wrapper1">
          <div className="skill-column1">
            <h4>TEACHING</h4>

            <div className="skill-tags1">
              {mentor.teaching.map((item, index) => (
                <span key={index}>{item}</span>
              ))}
            </div>
          </div>

          <div className="skill-column">
            <h4>LEARNING</h4>

            <div className="skill-tags1">
              {mentor.learning.map((item, index) => (
                <span key={index}>{item}</span>
              ))}
            </div>
          </div>
        </div>

        {/* BUTTONS */}

        <div className="mentor-actions">
          <button
            className="skip-btn"
            onClick={onSkip}
            title="Skip"
          >
            <FaTimes />
          </button>

          

          <button
            className="like-btn"
            onClick={onApprove}
            title="Approve"
          >
            <FaHeart />
          </button>
        </div>
      </div>

      <p className="mentor-footer">
        Swipe right to approve &amp; add to Favorites, swipe left to skip.
      </p>
    </motion.div>
  );
};
export default MenCard;