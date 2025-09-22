import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getJSON, setJSON } from "../lib/storage";
import type { PantryItem } from "../lib/types";
import { Plus, Minus, Trash2, Edit2, ImagePlus, Wand2 } from "lucide-react";
import { v4 as uuid } from "uuid";

const PANTRY_KEY = "hm.pantry.v1";
const FRIDGE_PHOTO_KEY = "hm.fridge.v1.photo"; // base64 string

const CATEGORIES = ["Sebze","Et","Süt","Kuru Gıda","Baharat","Diğer"] as const;
type Category = typeof CATEGORIES[number];
type CategoryFilter = Category | "Hepsi";

const UNITS = ["adet","g","kg","ml","L","paket"] as const;
type Unit = typeof UNITS[number];

type Sort = "name" | "category";

export default function PantryPage() {
  const nav = useNavigate();

  const [items, setItems] = useState<PantryItem[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("Hepsi"); // <- filtre için
  const [sort, setSort] = useState<Sort>("category");
  const [photo, setPhoto] = useState<string | null>(null);

  useEffect(() => {
    setItems(getJSON<PantryItem[]>(PANTRY_KEY, []));
    setPhoto(getJSON<string | null>(FRIDGE_PHOTO_KEY, null));
  }, []);

  useEffect(() => { setJSON(PANTRY_KEY, items); }, [items]);
  useEffect(() => { setJSON(FRIDGE_PHOTO_KEY, photo); }, [photo]);

  const filtered = useMemo(() => {
    let list = items.filter(i =>
        i.name.toLowerCase().includes(query.toLowerCase()) &&
        (category === "Hepsi" || i.category === category)
    );
    if (sort === "name") {
      list = [...list].sort((a,b)=>a.name.localeCompare(b.name,"tr"));
    } else {
      list = [...list].sort((a,b)=>
          a.category.localeCompare(b.category,"tr") ||
          a.name.localeCompare(b.name,"tr")
      );
    }
    return list;
  }, [items, query, category, sort]);

  function addItem(d: Omit<PantryItem,"id"|"updatedAt">) {
    const idx = items.findIndex(x =>
        x.name.trim().toLowerCase() === d.name.trim().toLowerCase() && x.unit === d.unit
    );
    if (idx >= 0) {
      const copy = [...items];
      copy[idx] = { ...copy[idx], amount: copy[idx].amount + d.amount, updatedAt: new Date().toISOString() };
      setItems(copy);
    } else {
      setItems([{ id: uuid(), updatedAt: new Date().toISOString(), ...d }, ...items]);
    }
  }

  const inc = (id:string)=> setItems(prev=>prev.map(x=>x.id===id?{...x,amount:x.amount+1,updatedAt:new Date().toISOString()}:x));
  const dec = (id:string)=> setItems(prev=>prev.flatMap(x=>{
    if(x.id!==id) return [x];
    const amount = Math.max(0, x.amount-1);
    if(amount===0) return [];
    return [{...x, amount, updatedAt:new Date().toISOString()}];
  }));
  const remove = (id:string)=> setItems(prev=>prev.filter(x=>x.id!==id));

  async function onPickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return;
    const b64 = await fileToBase64(f);
    setPhoto(b64);
  }
  const clearPhoto = ()=> setPhoto(null);

  return (
      <div className="mx-auto max-w-screen-sm px-4 py-4">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur flex items-center justify-between py-3">
          <h1 className="text-xl font-semibold">Kilerim</h1>
          <div className="flex items-center gap-2">
            <label className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800">
              <ImagePlus className="w-4 h-4" />
              <span>Fotoğraf Ekle</span>
              <input type="file" accept="image/*" className="hidden" onChange={onPickPhoto}/>
            </label>
            <button
                onClick={()=>nav("/pantry-recipes")}
                className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <Wand2 className="w-4 h-4" /><span>Tarif Öner</span>
            </button>
          </div>
        </div>

        {/* Buzdolabı Fotoğrafı */}
        <div className="mb-4 rounded-2xl border p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="font-medium">Buzdolabı</div>
            {photo && <button onClick={clearPhoto} className="text-sm underline">Kaldır</button>}
          </div>
          {photo ? (
              <img src={photo} alt="Fridge" className="w-full aspect-video object-cover rounded-xl" />
          ) : (
              <div className="text-sm text-neutral-500">Fotoğraf eklenmedi.</div>
          )}
        </div>

        {/* Filtreler */}
        <div className="rounded-2xl border bg-white p-3 shadow-sm grid gap-2 md:grid-cols-3">
          <input
              className="rounded-xl border px-3 py-2 md:col-span-1"
              placeholder="Ara (örn. domates)"
              value={query}
              onChange={e=>setQuery(e.target.value)}
          />
          <select
              className="rounded-xl border px-3 py-2"
              value={category}
              onChange={e=>setCategory(e.target.value as CategoryFilter)}
          >
            <option value="Hepsi">Hepsi</option>
            {CATEGORIES.map(c=>(
                <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
              className="rounded-xl border px-3 py-2"
              value={sort}
              onChange={e=>setSort(e.target.value as Sort)}
          >
            <option value="category">Kategori</option>
            <option value="name">Ada göre</option>
          </select>
        </div>

        {/* Hızlı Ekle */}
        <QuickAdd onAdd={addItem} />

        {/* Liste */}
        <ul className="mt-3 space-y-2">
          {filtered.map(it=>(
              <li key={it.id} className="rounded-2xl border p-3 flex items-center justify-between">
                <div>
                  <div className="font-medium">{it.name}</div>
                  <div className="text-sm text-neutral-500">{it.category} · {it.amount} {it.unit}</div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={()=>dec(it.id)} className="rounded-xl border p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800" aria-label="Azalt">
                    <Minus className="w-4 h-4"/>
                  </button>
                  <button onClick={()=>inc(it.id)} className="rounded-xl border p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800" aria-label="Arttır">
                    <Plus className="w-4 h-4"/>
                  </button>
                  <button className="rounded-xl border p-2 opacity-50 cursor-not-allowed" title="Düzenle (opsiyonel modal)">
                    <Edit2 className="w-4 h-4"/>
                  </button>
                  <button onClick={()=>remove(it.id)} className="rounded-xl border p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-red-600" aria-label="Sil">
                    <Trash2 className="w-4 h-4"/>
                  </button>
                </div>
              </li>
          ))}
          {filtered.length===0 && (
              <li className="text-sm text-neutral-500">Kayıt yok. Ürün ekleyin.</li>
          )}
        </ul>
      </div>
  );
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((res, rej)=>{
    const r = new FileReader();
    r.onload = () => res(r.result as string);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}

function QuickAdd({ onAdd }:{ onAdd:(d: Omit<PantryItem,"id"|"updatedAt">)=>void }) {
  const [name,setName]=useState("");
  const [amount,setAmount]=useState<number>(1);
  const [unit,setUnit]=useState<Unit>("adet");
  const [category,setCategory]=useState<Category>("Diğer"); // <- gerçek kategori

  return (
      <div className="rounded-2xl border p-3 grid grid-cols-2 md:grid-cols-5 gap-2 mt-3">
        <input
            className="rounded-xl border px-3 py-2 col-span-2"
            placeholder="Ürün adı"
            value={name}
            onChange={e=>setName(e.target.value)}
        />
        <input
            type="number"
            min={0}
            className="rounded-xl border px-3 py-2"
            value={amount}
            onChange={e=>setAmount(Number(e.target.value||0))}
        />
        <select
            className="rounded-xl border px-3 py-2"
            value={unit}
            onChange={e=>setUnit(e.target.value as Unit)}
        >
          {UNITS.map(u=><option key={u} value={u}>{u}</option>)}
        </select>
        <select
            className="rounded-xl border px-3 py-2"
            value={category}
            onChange={e=>setCategory(e.target.value as Category)}
        >
          {CATEGORIES.map(c=><option key={c} value={c}>{c}</option>)}
        </select>
        <button
            onClick={()=>{
              if(!name.trim()) return;
              onAdd({name:name.trim(), amount:Math.max(0,amount), unit, category});
              setName(""); setAmount(1);
            }}
            className="col-span-2 md:col-span-5 rounded-xl border px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          Ekle
        </button>
      </div>
  );
}
