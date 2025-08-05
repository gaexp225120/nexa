import React from "react";

interface UserInfoProps {
  name?: string;
  email?: string;
  avatar?: string;
}

export const UserInfo: React.FC<UserInfoProps> = ({
  name = "John Doe",
  email = "john.doe@example.com",
  avatar,
}) => {
  return (
    <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl text-white shadow-lg mb-4">
      <div className="flex-shrink-0">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="w-15 h-15 rounded-full object-cover border-3 border-white/20"
          />
        ) : (
          <div className="w-15 h-15 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold border-3 border-white/30">
            {name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-1">{name}</h3>
        <p className="text-white/80 text-sm mb-4">{email}</p>
        <div className="flex gap-6 flex-wrap">
          <span className="text-sm text-white/90">
            <strong className="text-white">Portfolio Value:</strong> $12,345.67
          </span>
          <span className="text-sm text-white/90">
            <strong className="text-white">Total Holdings:</strong> 8
          </span>
        </div>
      </div>
    </div>
  );
};
