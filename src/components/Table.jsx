import TableRow from "./TableRow";

export default function Table({ users, onDelete }) {
  if (users.length === 0) {
    return <p className="empty">Foydalanuvchilar yo'q</p>;
  }

  return (
    <div className="cards">
      {users.map((user) => (
        <TableRow key={user.id} user={user} onDelete={onDelete} />
      ))}
    </div>
  );
}
