export default function TableRow({ user, onDelete }) {
  return (
    <div className="card">
      <img src={user.image} alt={user.name} />
      <h3>
        {user.name} {user.lastname}
      </h3>
      <p className="job">{user.job}</p>
      <p className="age">{user.age} yosh</p>

      <div className="actions">
        <button className="btn delete" onClick={() => onDelete(user.id)}>
          O'chirish
        </button>
      </div>
    </div>
  );
}
