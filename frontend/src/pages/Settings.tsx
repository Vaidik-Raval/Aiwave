import React, { useState, useRef } from "react";
import { User, Edit3, Loader2, Globe, LogOut } from "lucide-react";
import { toast } from "react-toastify";
import { AuthService } from "../services/auth";
import { useNavigate } from "react-router-dom";

const Settings = ({setIsAuthenticated}) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
  });
  const [profilePhoto, setProfilePhoto] = useState(user?.profilePhoto || "");
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState("en");
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(URL.createObjectURL(file));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formPayload = new FormData();
      formPayload.append("username", formData.username);

      if (fileInputRef.current?.files?.[0]) {
        formPayload.append("profilePhoto", fileInputRef.current.files[0]);
      }

      const response = await AuthService.updateProfile(formPayload);
      const user = response.data;
      localStorage.setItem("user", JSON.stringify(user));
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out");
    setIsAuthenticated(false)
    navigate("/login");
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold mb-8">Settings</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8">
        {/* Account Settings */}
        <div className="bg-gray-800 rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <User className="w-5 h-5" />
            Account Settings
          </h2>

            <div className="flex flex-col">
                    <div className="relative mb-4">
                      <img
                         src={previewUrl || import.meta.env.VITE_APP_FILE_URL + user?.profilePhoto || "/default-profile.jpg"}
                        alt="Profile"
                        className="w-24 h-24 rounded-full object-cover border-2 border-gray-700"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-0 left-16 bg-primary-500 rounded-full p-2 hover:bg-primary-600"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handlePhotoChange}
                      accept="image/*"
                      className="hidden"
                    />
                  </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">
              Display Name
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              value={formData.email}
              readOnly
              className="w-full px-4 py-2 rounded-lg bg-gray-700 text-gray-400 cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center gap-2 px-4 py-2 bg-primary-500 rounded-lg hover:bg-primary-600 disabled:bg-gray-600"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <User className="w-4 h-4" />
                Update Profile
              </>
            )}
          </button>
        </div>

        {/* Language */}
        <div className="bg-gray-800 rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Language
          </h2>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 rounded-lg"
          >
            <option value="en">English</option>
            {/* <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option> */}
          </select>
        </div>

        {/* Logout */}
        <div className="bg-gray-800 rounded-xl p-6">
          <button
            onClick={handleLogout}
            className="w-full flex justify-center items-center gap-2 px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700 text-white"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
