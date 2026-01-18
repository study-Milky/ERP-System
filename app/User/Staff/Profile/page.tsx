'use client';

import { useState, useEffect } from 'react';
import './Profile.css';

interface Profile {
  name: string;
  email: string;
  phone: string;
  image: File | null;
  imageURL: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>({
    name: '',
    email: '',
    phone: '',
    image: null,
    imageURL: '',
  });

  const [savedProfiles, setSavedProfiles] = useState<Profile[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const saved = localStorage.getItem('profiles');
    if (saved) {
      setSavedProfiles(JSON.parse(saved));
    } else {
      setSavedProfiles([]);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfile({
        ...profile,
        image: file,
        imageURL: URL.createObjectURL(file),
      });
    }
  };

  const handleSave = () => {
    if (!profile.name || !profile.email || !profile.phone || !profile.image) {
      setError('All fields including profile picture are required!');
      return;
    }

    setError('');
    const newProfiles = [...savedProfiles, profile];
    setSavedProfiles(newProfiles);
    localStorage.setItem('profiles', JSON.stringify(newProfiles));
    setProfile({ name: '', email: '', phone: '', image: null, imageURL: '' });
  };

  const handleDelete = (index: number) => {
    const newProfiles = savedProfiles.filter((_, i) => i !== index);
    setSavedProfiles(newProfiles);
    localStorage.setItem('profiles', JSON.stringify(newProfiles));
  };

  return (
    <div className="profile-container1">
      <h1>Profile Page</h1>

      <div className="form-container1">
        <input type="text" name="name" placeholder="Name" value={profile.name} onChange={handleChange} />
        <input type="email" name="email" placeholder="Email" value={profile.email} onChange={handleChange} />
        <input type="text" name="phone" placeholder="Phone" value={profile.phone} onChange={handleChange} />
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {profile.imageURL && <img src={profile.imageURL} alt="Preview" className="preview-img1" />}

        <button onClick={handleSave}>Save</button>
        {error && <p className="error">{error}</p>}
      </div>

      <h2>Saved Profiles</h2>

      <div className="cards-container1">
        {savedProfiles.map((p, index) => (
          <div className="profile-card1" key={index}>
            <div className="image-box1">
              {p.imageURL && <img src={p.imageURL} alt="Profile" className="card-img" />}
            </div>

            <p><strong>Name:</strong> {p.name}</p>
            <p><strong>Email:</strong> {p.email}</p>
            <p><strong>Phone:</strong> {p.phone}</p>

            <button className="delete-btn1" onClick={() => handleDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
