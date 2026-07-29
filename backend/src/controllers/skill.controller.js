const User = require("../model/User");

const getTopTeachSkills = async (req, res) => {
  try {
    const users = await User.find().select("teachSkills");

    const skillCounts = {};

    users.forEach((user) => {
      user.teachSkills.forEach((skill) => {
        const skillName = skill.trim();

        if (!skillName) return;

        if (skillCounts[skillName]) {
          skillCounts[skillName]++;
        } else {
          skillCounts[skillName] = 1;
        }
      });
    });

    const topSkills = Object.entries(skillCounts)
      .map(([skill, count]) => ({
        skill,
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);

    return res.status(200).json({
      success: true,
      message: "Top teaching skills fetched successfully.",
      data: topSkills,
    });
  } catch (error) {
    console.error("Top Teach Skills Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getTopTeachSkills,
};
