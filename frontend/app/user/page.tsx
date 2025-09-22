import UserList from "@/components/clientCom/userList";
import { fetchUsers } from "@/lib/fetchUsers";

const User = async () => {
  const data = await fetchUsers();
  return <UserList data={data} />;
};

export default User;
