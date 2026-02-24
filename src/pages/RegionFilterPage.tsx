import { useLoaderData, useSearchParams,} 
from "react-router-dom";

import {
  MapIcon,
  BuildingOffice2Icon,
  MapPinIcon,
  ChevronDownIcon,
  FunnelIcon,
  ArrowDownIcon,
  GlobeAsiaAustraliaIcon
} from "@heroicons/react/24/outline";

export interface Province {
  id: number;
  name: string;
}

export interface Regency {
  id: number;
  name: string;
  province_id: number;
}

export interface District {
  id: number;
  name: string;
  regency_id: number;
}

interface LoaderData {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
}

/* ================= LOADER ================= */

export async function loader(): Promise<LoaderData> {
  const res = await fetch("/data/indonesia_regions.json");
  if (!res.ok) throw new Error("Failed to fetch regions");
  return res.json();
}

/* ================= PAGE ================= */

export default function RegionFilterPage() {
  const { provinces, regencies, districts } =
    useLoaderData() as LoaderData;

  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = Number(searchParams.get("province")) || 0;
  const regencyId = Number(searchParams.get("regency")) || 0;
  const districtId = Number(searchParams.get("district")) || 0;

  const selectedProvince = provinces.find(p => p.id === provinceId);
  const selectedRegency = regencies.find(r => r.id === regencyId);
  const selectedDistrict = districts.find(d => d.id === districtId);

  const filteredRegencies = provinceId
    ? regencies.filter(r => r.province_id === provinceId)
    : [];

  const filteredDistricts = regencyId
    ? districts.filter(d => d.regency_id === regencyId)
    : [];

  /* ================= HANDLERS ================= */

  const handleProvinceChange = (value: string) => {
    setSearchParams({
      province: value,
    });
  };

  const handleRegencyChange = (value: string) => {
    setSearchParams({
      province: String(provinceId),
      regency: value,
    });
  };

  const handleDistrictChange = (value: string) => {
    setSearchParams({
      province: String(provinceId),
      regency: String(regencyId),
      district: value,
    });
  };

  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <div className="min-h-screen flex bg-gray-50">

    {/* Sidebar */}
    <aside className="w-80 bg-gray-50 border-r p-6 flex flex-col">

    {/* Header */}
    <div>
        <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-2xl">
                <GlobeAsiaAustraliaIcon className="w-6 h-6 text-blue-600" />
            </div>

            <h2 className="text-lg font-semibold text-gray-800">
                Frontend Assesment
            </h2>
        </div>

        <h1 className="mt-20 text-xs font-semibold text-gray-400 tracking-[0.3em] uppercase">
        Filter Wilayah
        </h1>
    </div>

    {/* Form Area */}
    <div className="mt-8 space-y-6">

        {/* Province */}
        <div>
        <label className="block text-sm mb-1">
            PROVINSI
        </label>

        <div className="relative">
            <MapIcon className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />

            <select
            value={provinceId || ""}
            onChange={(e) => handleProvinceChange(e.target.value)}
            className="w-full appearance-none bg-gray-50 border border-gray-300 rounded-2xl pl-12 pr-10 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
            <option value="">Pilih Provinsi</option>
            {provinces.map(p => (
                <option key={p.id} value={p.id}>
                {p.name}
                </option>
            ))}
            </select>

            <ChevronDownIcon className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        </div>

        {/* Regency */}
        <div>
        <label className="block text-sm mb-1">
            KOTA/KABUPATEN
        </label>

        <div className="relative">
            <BuildingOffice2Icon className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />

            <select
            value={regencyId || ""}
            disabled={!provinceId}
            onChange={(e) => handleRegencyChange(e.target.value)}
            className="w-full appearance-none bg-gray-50 border border-gray-300 rounded-2xl pl-12 pr-10 py-3 text-gray-700 disabled:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
            <option value="">Pilih Kota/Kabupaten</option>
            {filteredRegencies.map(r => (
                <option key={r.id} value={r.id}>
                {r.name}
                </option>
            ))}
            </select>

            <ChevronDownIcon className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        </div>

        {/* District */}
        <div>
        <label className="block text-sm mb-1">
            KECAMATAN
        </label>

        <div className="relative">
            <MapPinIcon className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />

            <select
            value={districtId || ""}
            disabled={!regencyId}
            onChange={(e) => handleDistrictChange(e.target.value)}
            className="w-full appearance-none bg-gray-50 border border-gray-300 rounded-2xl pl-12 pr-10 py-3 text-gray-700 disabled:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            >
            <option value="">Pilih Kecamatan</option>
            {filteredDistricts.map(d => (
                <option key={d.id} value={d.id}>
                {d.name}
                </option>
            ))}
            </select>

            <ChevronDownIcon className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        </div>

    </div>

    {/* Reset Button */}
    <button
        onClick={handleReset}
        className="w-full mt-20 flex items-center justify-center gap-2 border-2 border-blue-500 text-blue-600 py-3 rounded-2xl hover:bg-blue-50 transition"
    >
        <FunnelIcon className="w-5 h-5" />
        RESET
    </button>

    </aside>

      {/* Content */}
      <main className="flex-1 bg-gray-50">
        <div className="border-b bg-white px-10 py-6">
            <div className="text-sm tracking-wide">
                <span className="text-gray-400">Indonesia</span>

                {selectedProvince && (
                <>
                    <span className="text-gray-400"> &gt; {selectedProvince.name}</span>
                </>
                )}

                {selectedRegency && (
                <>
                    <span className="text-gray-400"> &gt; {selectedRegency.name}</span>
                </>
                )}

                {selectedDistrict && (
                <>
                    <span className="text-gray-400"> &gt; </span>
                    <span className="text-blue-600 font-medium">
                    {selectedDistrict.name}
                    </span>
                </>
                )}
            </div>
        </div>
        
        <div className="px-10 py-24 text-center">
            <div className="flex flex-col items-center">

                {/* PROVINSI */}
                {selectedProvince && (
                <>
                    <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-blue-400 mb-6">
                        PROVINSI
                    </p>
                    <h1 className="text-7xl font-extrabold text-gray-900">
                        {selectedProvince.name}
                    </h1>
                    </div>

                    {(selectedRegency || selectedDistrict) && (
                    <ArrowDownIcon className="w-8 h-8 text-gray-300 my-16" />
                    )}
                </>
                )}

                {/* KOTA / KABUPATEN */}
                {selectedRegency && (
                <>
                    <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-blue-400 mb-6">
                        KOTA / KABUPATEN
                    </p>
                    <h1 className="text-6xl font-bold text-gray-800">
                        {selectedRegency.name}
                    </h1>
                    </div>

                    {selectedDistrict && (
                    <ArrowDownIcon className="w-8 h-8 text-gray-300 my-16" />
                    )}
                </>
                )}

                {/* KECAMATAN */}
                {selectedDistrict && (
                <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-blue-400 mb-6">
                    KECAMATAN
                    </p>
                    <h1 className="text-5xl font-semibold text-gray-800">
                    {selectedDistrict.name}
                    </h1>
                </div>
                )}

            </div>
            </div>

        </main>
    </div>
  );
}