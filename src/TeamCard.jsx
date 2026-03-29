function TeamCard({ team }) {
  return (
    <div className="team-card">
      <img className="avatar" src={team.avatar} alt="avatar" />
      <h2>{team.name}</h2>

      <ul>
        {team.members.map((member, index) => (
          <li key={index}>{member}</li>
        ))}
      </ul>
    </div>
  );
}

export default TeamCard;