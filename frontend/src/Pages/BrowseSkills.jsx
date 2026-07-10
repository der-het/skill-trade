// import React, { useState } from "react";

// import mentors from "../data/mentors";
// import "./BrowseSkills.css";
// import Sidebar from "../dash-com/Sidebar";
// import Topbar from "../dash-com/Topbar";
// import MenCard from "../bro-com/MenCard";

// const BrowseSkills = () => {
//   const [mentorList, setMentorList] = useState(mentors);

//   const handleSkip = () => {
//     setMentorList(prev => prev.slice(1));
//   };

//   const handleApprove = () => {
//     setMentorList(prev => prev.slice(1));
//   };

//   const handleSave = () => {
//     alert("Saved");
//   };

//   return (
//     <div className="browse-layout">

//       <Sidebar/>

//       <div className="browse-main">

//         <Topbar/>

//         <div className="browse-content">

//           {mentorList.length > 0 ? (
//             <MenCard
//               mentor={mentorList[0]}
//               onSkip={handleSkip}
//               onApprove={handleApprove}
//               onSave={handleSave}
//             />
//           ) : (
//             <div className="empty-state">
//               <h2>No More Mentors</h2>
//             </div>
//           )}

//         </div>

//       </div>

//     </div>
//   );
// };

// export default BrowseSkills;

import React, { useState } from "react";
import mentors from "../data/mentors";
import "./BrowseSkills.css";

import Sidebar from "../dash-com/Sidebar";
import Topbar from "../dash-com/Topbar";
import MenCard from "../bro-com/MenCard";

const BrowseSkills = () => {
  const [mentorList, setMentorList] = useState(mentors);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const nextCard = () => {
    setMentorList((prev) => prev.slice(1));
  };

  // Left Swipe
  const handleSkip = () => {
    alert("Mentor Skipped");
    nextCard();
  };

  // Bookmark Button
  const handleSave = () => {
    alert("Added to Favorites");
  };

  // Heart Button
  const handleApprove = () => {
    alert("Mentor Approved");
    nextCard();
  };

  // Swipe Right
  const handleSwipeRight = () => {
    alert("Mentor Approved & Added to Favorites");
    nextCard();
  };

  // Swipe Left
  const handleSwipeLeft = () => {
    alert("Mentor Skipped");
    nextCard();
  };

  return (
    <div className="dashboard3">
      <Sidebar open={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

      <div className="dashboard-main3">
        <Topbar openSidebar={() => setSidebarOpen(true)} />

        <div className="browse-page3">
          <div className="browse-center3">
            {mentorList.length > 0 ? (
              <MenCard
                mentor={mentorList[0]}
                onSkip={handleSkip}
                onSave={handleSave}
                onApprove={handleApprove}
                onSwipeRight={handleSwipeRight}
                onSwipeLeft={handleSwipeLeft}
              />
            ) : (
              <div className="empty-card3">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
                  alt=""
                />

                <h2>No More Mentors</h2>

                <p>You've already viewed every mentor.</p>

                <button onClick={() => setMentorList(mentors)}>Reload</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowseSkills;
