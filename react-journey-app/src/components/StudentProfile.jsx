function StudentProfile({ name, kelas, hobi }) {
  return (
    <div className="student-profile">
      <div className="avatar">{name.charAt(0)}</div>
      <h3>{name}</h3>
      <p>{kelas}</p>
      <p>Hobi: {hobi}</p>
    </div>
  );
}

export default StudentProfile;
