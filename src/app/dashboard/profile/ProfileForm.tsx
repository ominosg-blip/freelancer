"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import Cropper from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { getCroppedImg } from "@/lib/utils/cropImage";
import { updateProfile } from "./actions";

export default function ProfileForm({ profile }: { profile: any }) {
  const [isPending, startTransition] = useTransition();

  // Selected image logic
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  
  // The final file to upload and preview
  const [croppedPreview, setCroppedPreview] = useState<string | null>(profile?.avatar_url || null);
  const [croppedFile, setCroppedFile] = useState<File | null>(null);

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const imageDataUrl = URL.createObjectURL(file);
      setImageSrc(imageDataUrl);
    }
  };

  const onCropComplete = (croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleCropSave = async () => {
    try {
      if (!imageSrc || !croppedAreaPixels) return;
      const file = await getCroppedImg(imageSrc, croppedAreaPixels, "avatar.jpg");
      if (file) {
        setCroppedFile(file);
        setCroppedPreview(URL.createObjectURL(file));
      }
      setImageSrc(null); // Close modal
    } catch (e) {
      console.error(e);
    }
  };

  const handleAction = (formData: FormData) => {
    if (croppedFile) {
      formData.set("avatar", croppedFile);
    }
    
    startTransition(async () => {
      await updateProfile(formData);
    });
  };

  return (
    <>
      <form action={handleAction} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-700">First Name</label>
            <input 
              name="first_name" 
              defaultValue={profile?.first_name || ""} 
              className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-500" 
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-700">Last Name</label>
            <input 
              name="last_name" 
              defaultValue={profile?.last_name || ""} 
              className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-500" 
              required
            />
          </div>
        </div>

        <div className="space-y-4 flex flex-col">
          <label className="text-sm font-bold text-stone-700">Profile Avatar</label>
          <div className="flex gap-6 items-center">
            <div className="w-20 h-20 rounded-full bg-stone-100 overflow-hidden shrink-0 border border-stone-200 shadow-sm relative flex items-center justify-center text-xl font-bold text-stone-400">
              {croppedPreview ? (
                <Image src={croppedPreview} alt="Current" fill className="object-cover" sizes="80px" />
              ) : (
                profile?.first_name?.charAt(0) || "U"
              )}
            </div>
            <div className="flex-1">
              <input 
                type="file" 
                accept="image/*"
                onChange={onFileChange}
                className="w-full text-sm text-stone-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100 cursor-pointer" 
              />
              <p className="text-xs text-stone-400 mt-2">Maximum file size: 2MB.</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-stone-700">Bio</label>
          <textarea 
            name="bio"
            rows={4}
            defaultValue={profile?.bio || ""} 
            placeholder="Tell us a bit about yourself, your skills, and what you are studying..."
            className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none" 
          />
        </div>

        <div className="pt-4 flex justify-end">
          <Button type="submit" disabled={isPending} className="w-full md:w-auto bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-8 h-12 font-bold disabled:opacity-50">
            {isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>

      {/* Instagram-style Crop Modal */}
      {imageSrc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden flex flex-col shadow-2xl">
            <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50">
              <h3 className="font-bold text-stone-900">Crop Avatar</h3>
              <button type="button" onClick={() => setImageSrc(null)} className="text-stone-400 hover:text-stone-900">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
              </button>
            </div>
            
            <div className="relative h-80 w-full bg-stone-900">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onCropComplete={onCropComplete}
                onZoomChange={setZoom}
              />
            </div>
            
            <div className="p-5 flex flex-col gap-4 bg-white">
               <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-stone-500">Zoom</span>
                  <input
                    type="range"
                    value={zoom}
                    min={1}
                    max={3}
                    step={0.1}
                    aria-labelledby="Zoom"
                    onChange={(e) => setZoom(Number(e.target.value))}
                    className="flex-1 w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                  />
               </div>
              <Button type="button" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold h-12 rounded-xl" onClick={handleCropSave}>
                Confirm Selection
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}