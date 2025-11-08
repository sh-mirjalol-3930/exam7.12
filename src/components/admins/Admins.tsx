import { useEffect, useState } from "react";
import { useQueryHandler } from "../../hooks/useQuery/UseQuery";

interface Admins {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  image: string;
}

const Admins = () => {
    const { data, isLoading, error } = useQueryHandler({
      url: "api/staff/all-admins",
      pathname: "admins",
    });

    const [admins, setAdmins] = useState<Admins[]>([]);

    useEffect(() => {
      if (data?.data) {
        setAdmins(data.data);
      }
    }, [data]);

  return (
    <>
        <div className="container">
          <h1>Admins</h1>
          {isLoading && <p>Loading...</p>}
          {error && <p>Error: {error.message}</p>}

          <ul className="flex flex-col gap-[20px]">
            {admins.map((admin) => (
              <li key={admin._id}>
                <h2>{admin.first_name} {admin.last_name}</h2>
                <p>Email: {admin.email}</p>
              </li>
            ))}
          </ul>
        </div>
    </>
  )
}

export default Admins