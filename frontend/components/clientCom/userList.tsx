interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  city: string;
}

const UserList = ({ data }: { data: User[] }) => {
  return (
    <div>
      <h1>Users</h1>
      <ul>
        {data.map((user: User) => (
          <li key={user.id}>
            {user.id} {user.username} {user.email} {user.role}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
