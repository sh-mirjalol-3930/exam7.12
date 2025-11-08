import { useQueryHandler } from "../../hooks/useQuery/UseQuery";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Student {
  _id: string;
  first_name: string;
  last_name: string;
  // The API returns groups as an array of objects like: [{ group: "<id>" }]
  groups?: { group: string }[];
  phone: string;
}

const Students = () => {
const { data, isLoading, error } = useQueryHandler({
    url: "api/student/get-all-students",
    pathname: "students",
  });

const [students, setStudents] = useState<Student[]>([]);

useEffect(() => {
  if (data?.data) {
    setStudents(data.data);
  }
}, [data]);

  return (
    <>    
        <div className="container">
            <h1>Students</h1>
            {isLoading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {/* show a toast when error appears (side-effect) */}
            {error && toast.error(error.message)}
            <ul className="flex flex-col gap-[20px]">
              {students.map((student) => (
                <li className="flex items-center justify-between" key={student._id}>
                  <h2>{student.first_name} {student.last_name}</h2>
                  <p>
                    Group: {(student.groups ?? []).map(g => g.group).join(', ') || '—'}
                  </p>
                  <p>Phone: {student.phone}</p>
                </li>
              ))}
            </ul>
        </div>
      
    </>
  )
}

export default Students
