import { Fragment } from "react";

function UserList({ users }) {
  return (
    <div className="space-y-4">
      {users.map((user) => (
        <Fragment key={user.id}>
          <div className="bg-white rounded-xl shadow-md p-5 flex items-center gap-6">
            <span className="text-lg font-bold text-gray-800">{user.name}</span>
            <span className="text-sm text-blue-600">سن: {user.age}</span>
            <span className="text-sm text-green-600">شهر: {user.city}</span>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export default UserList;
