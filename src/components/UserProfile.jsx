import React, { useState } from 'react';
import { User, LogOut, Settings, X } from 'lucide-react';

const UserProfile = ({ user, onLogout }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('currentUser');
      onLogout();
    }
  };

  return (
    <>
      {/* User Button */}
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition border border-gray-200"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-full">
            <User className="text-white" size={20} />
          </div>
          <span className="font-medium text-gray-800">{user.name}</span>
        </button>

        {/* Dropdown Menu */}
        {showMenu && (
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="font-semibold text-gray-800">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>

            <button
              onClick={() => {
                setShowProfile(true);
                setShowMenu(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-2 text-gray-700"
            >
              <Settings size={18} />
              Profile Settings
            </button>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 hover:bg-red-50 flex items-center gap-2 text-red-600"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Profile Modal */}
      {showProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Profile</h2>
              <button
                onClick={() => setShowProfile(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-full">
                  <User className="text-white" size={48} />
                </div>
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">Name</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
                  {user.name}
                </div>
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">Email</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
                  {user.email}
                </div>
              </div>

              <div>
                <label className="block text-gray-600 text-sm mb-1">Member Since</label>
                <div className="px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
                  {new Date(user.createdAt).toLocaleDateString()}
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition mt-6"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserProfile;