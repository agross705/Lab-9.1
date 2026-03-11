// UserProfileCard Example

// const user = {
//   id: '1',
//   name: 'John Doe',
//   email: 'john.doe@example.com',
//   role: 'Software Engineer',
//   avatarUrl: 'https://example.com/avatar.jpg'
// };

// <UserProfileCard
//   user={user}
//   showEmail={true}
//   showRole={true}
//   onEdit={(userId) => alert(`Editing user ${userId}`)}
// >
//   <div className="text-sm text-gray-500">
//     Last login: 2 hours ago
//   </div>
// </UserProfileCard>

import type { UserProfileCardProps } from "../../types";

export default function UserProfileCard({
  user,
  showEmail,
  showRole,
  onEdit,
  children,
}: UserProfileCardProps) {
  onEdit ? onEdit("Hello") : console.log("No function");
  function handleClick(e){
    // const x = "This data is from our component!"
    onEdit(user.name)
  }
  return (
    <div className="max-w-sm rounded-lg shadow-md border p-4 bg-white">
      <div className="flex items-center gap-4">
          <img
            src={user.avatarUrl}
            alt={`&{user.name}'s avatar`}
            className="w-16 h-16 rounded-full object-cover"
          />
        </div>
        <div>
          <p>{user.name}</p>
          {showEmail ? <p>{user.email}</p> : showEmail}
          {showRole ? <p>{user.role}</p> : showRole}
          {children}
      </div>
      <button onClick={handleClick}>Edit Profile</button>
    </div>
  );
}
