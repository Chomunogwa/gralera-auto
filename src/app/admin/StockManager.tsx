"use client";

import { useRef, useState } from "react";
import { useVehicles } from "@/context/vehicles";
import { Vehicle, VehicleImage, DEFAULT_HP_TERMS } from "@/data/vehicles";
import { formatCurrency } from "@/lib/finance";

const BODY_TYPES = ["Hatchback", "SUV", "Saloon", "Estate", "Van", "Coupe"] as const;
const FUEL_TYPES = ["Petrol", "Diesel", "Hybrid", "Electric"] as const;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.readAsDataURL(file);
  });
}

export default function StockManager() {
  const { vehicles, updateVehicle, addVehicle, deleteVehicle, uploadMainImage, uploadGalleryImage, removeGalleryImage } = useVehicles();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [addingNew, setAddingNew] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const editingVehicle = vehicles.find((v) => v.id === editingId);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-900">Vehicle Stock</h2>
        <button
          onClick={() => { setAddingNew(true); setEditingId(null); }}
          className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          + Add vehicle
        </button>
      </div>

      {/* Add new vehicle form */}
      {addingNew && (
        <NewVehicleForm
          onSave={(v) => { addVehicle(v); setAddingNew(false); }}
          onCancel={() => setAddingNew(false)}
        />
      )}

      {/* Vehicle list */}
      <div className="mt-4 space-y-3">
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Collapsed row */}
            {editingId !== vehicle.id && (
              <div className="flex items-center gap-4 p-4">
                {/* Thumbnail */}
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={vehicle.image} alt={vehicle.model} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 truncate">{vehicle.year} {vehicle.make} {vehicle.model}</p>
                  <p className="text-sm text-slate-500">{vehicle.bodyType} · {vehicle.fuelType} · {vehicle.mileage.toLocaleString()} mi</p>
                  <p className="text-sm font-semibold text-brand-dark">{formatCurrency(vehicle.price)}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    onClick={() => { setEditingId(vehicle.id); setAddingNew(false); }}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand hover:text-brand"
                  >
                    Edit
                  </button>
                  {confirmDelete === vehicle.id ? (
                    <>
                      <button onClick={() => deleteVehicle(vehicle.id)} className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white">Confirm</button>
                      <button onClick={() => setConfirmDelete(null)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-500">Cancel</button>
                    </>
                  ) : (
                    <button onClick={() => setConfirmDelete(vehicle.id)} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-400 transition hover:bg-red-50">Delete</button>
                  )}
                </div>
              </div>
            )}

            {/* Expanded edit form */}
            {editingId === vehicle.id && editingVehicle && (
              <EditVehicleForm
                vehicle={editingVehicle}
                onSave={(updates) => { updateVehicle(vehicle.id, updates); setEditingId(null); }}
                onCancel={() => setEditingId(null)}
                onUploadMain={async (file) => {
                  const url = await readFileAsDataUrl(file);
                  uploadMainImage(vehicle.id, url);
                }}
                onUploadGallery={async (file, label) => {
                  const url = await readFileAsDataUrl(file);
                  uploadGalleryImage(vehicle.id, { url, label });
                }}
                onRemoveGallery={(index) => removeGalleryImage(vehicle.id, index)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Edit form ── */
function EditVehicleForm({
  vehicle,
  onSave,
  onCancel,
  onUploadMain,
  onUploadGallery,
  onRemoveGallery,
}: {
  vehicle: Vehicle;
  onSave: (updates: Partial<Vehicle>) => void;
  onCancel: () => void;
  onUploadMain: (file: File) => void;
  onUploadGallery: (file: File, label: string) => void;
  onRemoveGallery: (index: number) => void;
}) {
  const [form, setForm] = useState({
    make: vehicle.make,
    model: vehicle.model,
    year: vehicle.year,
    price: vehicle.price,
    mileage: vehicle.mileage,
    bodyType: vehicle.bodyType,
    fuelType: vehicle.fuelType,
    featured: vehicle.featured ?? false,
  });
  const [galleryLabel, setGalleryLabel] = useState("Exterior");
  const mainImgRef = useRef<HTMLInputElement>(null);
  const galleryImgRef = useRef<HTMLInputElement>(null);

  return (
    <div className="p-5 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <h3 className="font-semibold text-slate-900">Editing: {vehicle.year} {vehicle.make} {vehicle.model}</h3>
        <button onClick={onCancel} className="text-xs text-slate-400 hover:text-slate-700">✕ Close</button>
      </div>

      {/* Basic info */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label="Make" value={form.make} onChange={(v) => setForm({ ...form, make: v })} />
        <Field label="Model" value={form.model} onChange={(v) => setForm({ ...form, model: v })} />
        <Field label="Year" type="number" value={String(form.year)} onChange={(v) => setForm({ ...form, year: Number(v) })} />
        <Field label="Price (USD)" type="number" value={String(form.price)} onChange={(v) => setForm({ ...form, price: Number(v) })} />
        <Field label="Mileage (mi)" type="number" value={String(form.mileage)} onChange={(v) => setForm({ ...form, mileage: Number(v) })} />
        <div>
          <label className="text-xs font-semibold text-slate-600">Body type</label>
          <select value={form.bodyType} onChange={(e) => setForm({ ...form, bodyType: e.target.value as typeof form.bodyType })} className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm focus:border-brand focus:outline-none">
            {BODY_TYPES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Fuel type</label>
          <select value={form.fuelType} onChange={(e) => setForm({ ...form, fuelType: e.target.value as typeof form.fuelType })} className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm focus:border-brand focus:outline-none">
            {FUEL_TYPES.map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 pt-5">
          <input type="checkbox" id={`featured-${vehicle.id}`} checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-brand" />
          <label htmlFor={`featured-${vehicle.id}`} className="text-sm font-medium text-slate-700">Featured on homepage</label>
        </div>
      </div>

      {/* Main image */}
      <div className="border-t border-slate-100 pt-4">
        <p className="text-sm font-semibold text-slate-700 mb-3">Main cover image</p>
        <div className="flex items-center gap-4">
          <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-xl bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={vehicle.image} alt="Main" className="h-full w-full object-cover" />
          </div>
          <div>
            <input ref={mainImgRef} type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files?.[0]) onUploadMain(e.target.files[0]); }} />
            <button onClick={() => mainImgRef.current?.click()} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand hover:text-brand">
              Upload new main image
            </button>
            <p className="mt-1 text-xs text-slate-400">JPG, PNG or WebP recommended. Shown on all vehicle cards.</p>
          </div>
        </div>
      </div>

      {/* Gallery images */}
      <div className="border-t border-slate-100 pt-4">
        <p className="text-sm font-semibold text-slate-700 mb-3">Gallery images ({(vehicle.gallery ?? []).length} uploaded)</p>

        {/* Existing gallery */}
        {(vehicle.gallery ?? []).length > 0 && (
          <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {(vehicle.gallery ?? []).map((img, i) => (
              <div key={i} className="group relative">
                <div className="relative h-16 overflow-hidden rounded-lg bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt={img.label} className="h-full w-full object-cover" />
                </div>
                <p className="mt-1 truncate text-center text-[10px] text-slate-500">{img.label}</p>
                <button
                  onClick={() => onRemoveGallery(i)}
                  className="absolute right-0 top-0 hidden h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white group-hover:flex"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Upload new gallery image */}
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="text-xs font-semibold text-slate-600">Image label</label>
            <select value={galleryLabel} onChange={(e) => setGalleryLabel(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm focus:border-brand focus:outline-none">
              {["Front exterior", "Side profile", "Rear exterior", "Interior / cockpit", "Dashboard", "Engine bay", "Alloy wheels", "Boot / load area", "Under the hood"].map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <input
              ref={galleryImgRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  onUploadGallery(e.target.files[0], galleryLabel);
                  e.target.value = "";
                }
              }}
            />
            <button onClick={() => galleryImgRef.current?.click()} className="rounded-lg border border-brand px-4 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white">
              + Upload image
            </button>
          </div>
        </div>
        <p className="mt-1 text-xs text-slate-400">Upload multiple images: interior, different angles, engine bay, under the hood, etc.</p>
      </div>

      {/* Save / cancel */}
      <div className="flex gap-3 border-t border-slate-100 pt-4">
        <button
          onClick={() => onSave(form)}
          className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          Save changes
        </button>
        <button onClick={onCancel} className="rounded-full border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-400">
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ── New vehicle form ── */
function NewVehicleForm({ onSave, onCancel }: { onSave: (v: Vehicle) => void; onCancel: () => void }) {
  const [form, setForm] = useState({ make: "", model: "", year: new Date().getFullYear(), price: 0, mileage: 0, bodyType: "Hatchback" as const, fuelType: "Petrol" as const, featured: false });
  const imgRef = useRef<HTMLInputElement>(null);
  const [imageUrl, setImageUrl] = useState("");

  async function handleImg(file: File) {
    const url = await readFileAsDataUrl(file);
    setImageUrl(url);
  }

  function handleSave() {
    if (!form.make || !form.model || !form.price) return;
    const id = `${form.make.toLowerCase().replace(/\s+/g, "-")}-${form.model.toLowerCase().replace(/\s+/g, "-")}-${form.year}`;
    onSave({ ...form, id, image: imageUrl || "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80", gallery: [] });
  }

  return (
    <div className="mb-4 rounded-2xl border-2 border-brand/30 bg-brand/5 p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-900">Add new vehicle</h3>
        <button onClick={onCancel} className="text-xs text-slate-400 hover:text-slate-700">✕</button>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label="Make *" value={form.make} onChange={(v) => setForm({ ...form, make: v })} />
        <Field label="Model *" value={form.model} onChange={(v) => setForm({ ...form, model: v })} />
        <Field label="Year" type="number" value={String(form.year)} onChange={(v) => setForm({ ...form, year: Number(v) })} />
        <Field label="Price (USD) *" type="number" value={String(form.price)} onChange={(v) => setForm({ ...form, price: Number(v) })} />
        <Field label="Mileage (mi)" type="number" value={String(form.mileage)} onChange={(v) => setForm({ ...form, mileage: Number(v) })} />
        <div>
          <label className="text-xs font-semibold text-slate-600">Body type</label>
          <select value={form.bodyType} onChange={(e) => setForm({ ...form, bodyType: e.target.value as typeof form.bodyType })} className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm focus:border-brand focus:outline-none">
            {BODY_TYPES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-600">Fuel type</label>
          <select value={form.fuelType} onChange={(e) => setForm({ ...form, fuelType: e.target.value as typeof form.fuelType })} className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm focus:border-brand focus:outline-none">
            {FUEL_TYPES.map((f) => <option key={f}>{f}</option>)}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt="preview" className="h-16 w-24 rounded-lg object-cover" />
        )}
        <input ref={imgRef} type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files?.[0]) handleImg(e.target.files[0]); }} />
        <button onClick={() => imgRef.current?.click()} className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:border-brand hover:text-brand">
          {imageUrl ? "Change cover image" : "Upload cover image"}
        </button>
      </div>

      <div className="flex gap-3">
        <button onClick={handleSave} className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">Add vehicle</button>
        <button onClick={onCancel} className="rounded-full border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-600">Cancel</button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="text-xs font-semibold text-slate-600">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm focus:border-brand focus:outline-none" />
    </div>
  );
}
