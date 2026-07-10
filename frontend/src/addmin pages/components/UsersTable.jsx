import "./UsersTable.css";

const USERS = [
  {
    name: "Elena Thorne",
    email: "elena.t@example.com",
    skill: "UX Design",
    joined: "2 mins ago",
    status: "VERIFIED",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCulrtEiHf4pxmSvbQ6gnrWEFVl-SH0AD6LJ6QIhmKHbApvw6cY2Sr_VXiYn7dOfvjb6aBCkFbXl1SSw63TzKPYLQO7hoyWo77MblJ6TwI-hlcFz2IDUoczA_8pqRQkxFC1Eg9BWWxEY_wL4zQ44y-gWJJ7PcuBAlhX-S30Ek1x0cLmEwxSJH1RN0BB8W3r4xBTuP5o1XsfhdAD0lCtGm8bd7eKvyo8CMDrJrsfqG3cMaROEUQ6sP6HxA72FnD6FVe8cbSjDPI8oRD9",
  },
  {
    name: "Marcus Sterling",
    email: "m.sterling@studio.io",
    skill: "React Native",
    joined: "15 mins ago",
    status: "PENDING",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0dV_oVutWM8I4PTfX06BEIM0YxXLEq8vKo-Pc2muhRhfOqfPKVwdJHSr8-rypC7rbzbRzqU5euBavEMNXFDCadPKM78bKEwAhjy_Z_KBxwc57DY-TlOzVC0p9Aa2fmZuJP4jSJIuyqTcSLFo6ghOYVLV1-bhJHo7dqLz-MgJZgcA9KZF2F6kE6Ugg33mex_WRG_4SWwo7RfkL0jMU2CerAECzwyFRWoTZpQ_q8DIJ61LdWhAbKI6pP32jJX4c6B4nvZNQFzsfCmRR",
  },
  {
    name: "Jada Smith",
    email: "jada.art@web.com",
    skill: "Illustration",
    joined: "1 hour ago",
    status: "VERIFIED",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbnSw9w2k1cWdSFc5AGw9in07IcjcjjJBVraSDc2eEAOeW4zwHd3m2h380n8h8MOp1Alno1YbaO14zodmGZBQ5g69JczCpoGtKjcFHlz_NB-ub-ZrRQMguRxX-Pd33KXyyd1J8yXr-MpwORAQrqqtRPqqeHHe_qpfixKzShLwVCbPQL95wZg2hmw_jadZVY3ZwKFZHT_afjgZJRT9oIC8OJ3tI5fsk7w2BRAG23_4mUQy0RCXqi5cEQVOOQfOEVyW5T5QPre7D7iWM",
  },
];

function UsersTable() {
  return (
    <div className="glass-card users-table">
      <div className="users-table__header">
        <h4 className="users-table__title">Latest Registered Users</h4>
        <button className="users-table__view-all">View All Users</button>
      </div>

      <div className="users-table__scroll">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Main Skill</th>
              <th>Joined</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {USERS.map((user, index) => (
              <tr key={index}>
                <td>
                  <div className="users-table__user">
                    <img src={user.avatar} alt={user.name} />

                    <div>
                      <p className="users-table__name">{user.name}</p>
                      <p className="users-table__email">{user.email}</p>
                    </div>
                  </div>
                </td>

                <td>{user.skill}</td>

                <td>{user.joined}</td>

                <td>
                  <span
                    className={
                      user.status === "VERIFIED"
                        ? "status-badge status-badge--verified"
                        : "status-badge status-badge--pending"
                    }
                  >
                    {user.status}
                  </span>
                </td>

                <td className="users-table__actions">
                  <button className="users-table__more">⋮</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersTable;