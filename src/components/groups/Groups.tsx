import { useQueryHandler } from "../../hooks/useQuery/UseQuery";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Groups {
  course_id: string;
  teacher: string;
  started_group: string;
}

const Groups = () => {
const { data, isLoading, error } = useQueryHandler({
    url: "api/group/create-group",
    pathname: "Groups",
  });

const [Groups, setGroups] = useState<Groups[]>([]);

useEffect(() => {
  if (data?.data) {
    setGroups(data.data);
  }
}, [data]);

  return (
    <>    
        <div className="container">
            <h1>Groups</h1>
            {isLoading && <p>Loading...</p>}
            {error && <p>Error: {toast.error(error.message)}</p>}
            <ul className="flex flex-col gap-[20px]">
              {Groups.map((group) => (
                <li key={group.course_id}>
                  <h2>{group.teacher}</h2>
                  <p>Started Group: {group.started_group}</p>
                </li>
              ))}
            </ul>
        </div>
      
    </>
  )
}

export default Groups
