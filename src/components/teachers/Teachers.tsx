import { Button } from "antd"
import { useNavigate } from "react-router-dom";
import { useQueryHandler } from "../../hooks/useQuery/UseQuery";
import { useEffect, useState } from "react";

interface Teachers {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  field: string;
}

const Teachers = () => {
const navigate = useNavigate();
const { data, isLoading, error } = useQueryHandler({
    url: "api/teacher/get-all-teachers",
    pathname: "teachers",
  });

const [teachers, setTeachers] = useState<Teachers[]>([]);

useEffect(() => {
  if (data?.data) {
    setTeachers(data.data);
  }
}, [data]);

  return (
    <>    
        <div className="container">
            <h1>Teachers</h1>
            {isLoading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            <ul className="flex flex-col gap-[20px]">
              {teachers.map((teacher) => (
                <li key={teacher._id}>
                  <h2>{teacher.first_name} {teacher.last_name}</h2>
                  <p>Email: {teacher.email}</p>
                  <p>Phone: {teacher.phone}</p>
                  <p>Field: {teacher.field}</p>
                </li>
              ))}
            </ul>
        </div>
      
    </>
  )
}

export default Teachers
