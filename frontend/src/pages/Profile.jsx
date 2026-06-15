import React from 'react';

const Profile = () => {
  // Anggap ini data sementara, nanti kita ambil dari database backend
  const user = {
    name: "User Pembeli",
    email: "user@example.com",
    joinDate: "Mei 2026"
  };

  return (
    <div className="my-10 min-h-[50vh]">
      <div className="text-2xl font-medium mb-6">
        <p className="text-gray-500">MY <span className="text-gray-700 font-semibold">PROFILE</span></p>
      </div>

      <div className="flex flex-col gap-4 border p-6 rounded bg-slate-50 max-w-md">
        <div>
          <p className="text-sm text-gray-400">Nama Lengkap</p>
          <p className="text-lg font-medium text-gray-800">{user.name}</p>
        </div>
        <hr />
        <div>
          <p className="text-sm text-gray-400">Alamat Email</p>
          <p className="text-lg font-medium text-gray-800">{user.email}</p>
        </div>
        <hr />
        <div>
          <p className="text-sm text-gray-400">Bergabung Sejak</p>
          <p className="text-sm text-gray-600">{user.joinDate}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;