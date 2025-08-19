import React, { useState, useRef } from "react";
import { Edit3, User, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { AuthService } from "../services/auth";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [formData, setFormData] = useState({
    username: user?.username,
    email: user?.email,
  });
  const [profilePhoto, setProfilePhoto] = useState(user?.profilePhoto);
  const [isLoading, setIsLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
        setPreviewUrl(URL.createObjectURL(file)); // for instant preview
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
      setFormData({
        username: user.username,
        email: user.email,
      });

      setProfilePhoto(user?.profilePhoto);

      toast.success("Profile updated successfully!");
      // onUpdate(response.data.user);
    } catch (error) {
     toast.error("Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-800 rounded-lg mt-10">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <User className="w-5 h-5" />
        Profile
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Profile Photo */}
        <div className="flex flex-col items-center">
          <div className="relative mb-4">
            <img
               src={previewUrl || import.meta.env.VITE_APP_FILE_URL + user?.profilePhoto || "/default-profile.jpg"}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-2 border-gray-700"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 bg-primary-500 rounded-full p-2 hover:bg-primary-600"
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

        {/* Username */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            Username
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white"
            required
            minLength={3}
            maxLength={30}
          />
        </div>

        {/* Email (readonly) */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-300">
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            readOnly
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-gray-400 cursor-not-allowed"
          />
        </div>

        {/* Submit Button */}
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
      </form>
    </div>
  );
};

export default Profile;
