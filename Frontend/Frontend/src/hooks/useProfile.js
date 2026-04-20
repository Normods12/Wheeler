import { useState, useEffect } from "react";
import { getProfile, updateProfile } from "../services/UserService";

export function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await getProfile();
      setProfile(data);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async (userData) => {
    try {
      setLoading(true);
      const data = await updateProfile(userData);
      setProfile(data);
      setError(null);
      return data;
    } catch (err) {
      setError(err.message || "Failed to update profile");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return { profile, loading, error, saveProfile, refreshProfile: fetchProfile };
}