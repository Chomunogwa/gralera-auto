"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { vehicles as staticVehicles, Vehicle, VehicleImage } from "@/data/vehicles";

type VehiclesContextType = {
  vehicles: Vehicle[];
  updateVehicle: (id: string, updates: Partial<Vehicle>) => void;
  addVehicle: (vehicle: Vehicle) => void;
  deleteVehicle: (id: string) => void;
  uploadMainImage: (id: string, dataUrl: string) => void;
  uploadGalleryImage: (id: string, image: VehicleImage) => void;
  removeGalleryImage: (id: string, index: number) => void;
};

const VehiclesContext = createContext<VehiclesContextType>({
  vehicles: staticVehicles,
  updateVehicle: () => {},
  addVehicle: () => {},
  deleteVehicle: () => {},
  uploadMainImage: () => {},
  uploadGalleryImage: () => {},
  removeGalleryImage: () => {},
});

export function VehiclesProvider({ children }: { children: ReactNode }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(staticVehicles);

  function updateVehicle(id: string, updates: Partial<Vehicle>) {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...updates } : v))
    );
  }

  function addVehicle(vehicle: Vehicle) {
    setVehicles((prev) => [vehicle, ...prev]);
  }

  function deleteVehicle(id: string) {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
  }

  function uploadMainImage(id: string, dataUrl: string) {
    updateVehicle(id, { image: dataUrl });
  }

  function uploadGalleryImage(id: string, image: VehicleImage) {
    setVehicles((prev) =>
      prev.map((v) =>
        v.id === id
          ? { ...v, gallery: [...(v.gallery ?? []), image] }
          : v
      )
    );
  }

  function removeGalleryImage(id: string, index: number) {
    setVehicles((prev) =>
      prev.map((v) =>
        v.id === id
          ? { ...v, gallery: (v.gallery ?? []).filter((_, i) => i !== index) }
          : v
      )
    );
  }

  return (
    <VehiclesContext.Provider
      value={{ vehicles, updateVehicle, addVehicle, deleteVehicle, uploadMainImage, uploadGalleryImage, removeGalleryImage }}
    >
      {children}
    </VehiclesContext.Provider>
  );
}

export function useVehicles() {
  return useContext(VehiclesContext);
}
