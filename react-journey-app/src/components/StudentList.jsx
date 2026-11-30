import students from "../data/studentData";
import StudentProfile from "./StudentProfile";

function StudentList() {
  return (
    <section className="student-list">
      <h2>Daftar Siswa</h2>
      <div className="student-grid">
        {students.map((s) => (
          <StudentProfile key={s.id} name={s.name} kelas={s.kelas} hobi={s.hobi} />
        ))}
      </div>
    </section>
  );
}

export default StudentList;
