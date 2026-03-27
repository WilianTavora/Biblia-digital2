"use client";

import { useState, useEffect } from "react";
import SearchModal from "./SearchModal";
import ProfileModal from "./ProfileModal";

interface ProfileData {
  name: string;
  photo: string;
}

export default function TopAppBar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem("biblia_profile");
    if (savedProfile) {
      const data: ProfileData = JSON.parse(savedProfile);
      if (data.photo) {
        setProfilePhoto(data.photo);
      }
    }
  }, []);

  const defaultPhoto = "https://lh3.googleusercontent.com/aida-public/AB6AXuCv9v5LBSP9SlUSgHhp-xiSzHcvsuSuHLyxIOWDFAUiTpyOc2VngvFm1OgzhnOTi7xtqBOHHvRJmpDEZuTo5jcPn6YEQzYHFDU-xDDasxaJ3QGxb4nH0GISJn9aZ7Hp11gO9AgkHUyzbs19x_9V11WH2LC4C_emCWkvIff97RENSIONS";

  return (
    <>
      <header className="fixed top-0 w-full z-50 border-none bg-gradient-to-b from-[#10141a] to-transparent">
        <div className="flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-4">
            <button className="text-[#c6c5d4] hover:text-[#e9c176] transition-colors duration-300 outline-none">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="font-noto-serif text-xl italic text-[#e9c176]">Escrituras Sagradas</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-[#c6c5d4] hover:text-[#e9c176] transition-colors duration-300 outline-none"
            >
              <span className="material-symbols-outlined">search</span>
            </button>
            <button 
              onClick={() => setIsProfileOpen(true)}
              className="w-8 h-8 rounded-full bg-[#1c2026] flex items-center justify-center overflow-hidden border border-white/10 hover:border-secondary/50 transition-colors"
            >
              <img 
                alt="Perfil" 
                src={profilePhoto || defaultPhoto}
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        </div>
      </header>
      
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />

      <ProfileModal 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
      />
    </>
  );
}
