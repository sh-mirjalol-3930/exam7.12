import { useEffect, useState } from "react";
import { useQueryHandler } from "../../hooks/useQuery/UseQuery";

interface Manager {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  image: string;
}

const Managers = () => {
  const { data, isLoading, error } = useQueryHandler({
    url: "api/staff/all-managers",
    pathname: "managers",
  });

  const [managers, setManagers] = useState<Manager[]>([]);

  useEffect(() => {
    if (data?.data) {
      setManagers(data.data);
    }
  }, [data]);

  return (
    <>
    <div className="container">

      <h1>Managers</h1>
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}

      <ul className="flex flex-col gap-[20px]">
        {managers.map((manager) => (
          <li key={manager._id}>
            <h2>{manager.first_name} {manager.last_name}</h2>
            <p>Email: {manager.email}</p>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
};

export default Managers;
