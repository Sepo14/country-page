'use client'

import { useState } from "react";
import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";

type SortBy = 'population_desc' | 'population_asc' | 'name_desc' | 'name_asc' | 'area_desc' | 'area_asc'

type Region = 'Africa' | 'Americas' | 'Oceania' | 'Europe' | 'Asia'

const REGIONES: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania'
]

export default function CountryDisplay({ paises }: { paises: any[] }) {

    const [search, setSearch] = useState("")
    const [sortBy, setSortBy] = useState<SortBy>('population_desc')
    const [regionesActivas, setRegionesActivas] =
        useState<Region[]>(REGIONES)

    function toggleRegion(region: Region) {
        setRegionesActivas((prev) =>
            prev.includes(region)
                ? prev.filter((r) => r !== region)
                : [...prev, region]
        )
    }

    const paisesProcesados = useMemo(() => {

        const filtrados = paises.filter((pais) =>
            regionesActivas.includes(pais.region) && pais.cioc
        )

        return [...filtrados].sort((a, b) => {
            switch (sortBy) {
                case 'population_asc':
                    return a.population - b.population
                case 'population_desc':
                    return b.population - a.population
                case 'name_asc':
                    return a.name.common.localeCompare(b.name.common)
                case 'name_desc':
                    return b.name.common.localeCompare(a.name.common)
                case 'area_asc':
                    return a.area - b.area
                case 'area_desc':
                    return b.area - a.area
                default:
                    return 0
            }
        })
    }, [paises, regionesActivas, sortBy])

    const paisesBuscados = useMemo(() => {
        if (!search) return paisesProcesados;

        const searchLower = search.toLowerCase();

        return paisesProcesados.filter((pais) =>
            pais.name?.common
                ?.toLowerCase()
                .includes(searchLower)
        );
    }, [paisesProcesados, search]);

    return (
        <div className="flex w-full h-full flex-col p-4 gap-y-4">
            <div className="flex justify-between items-center w-full">
                <p className="text-lg">Found {paisesBuscados.length} countries</p>
                <div className="flex relative ">
                    <div className="pointer-events-none absolute inset-y-0 left-2 flex items-center">
                        <Image src="/Search 1.svg" width={25} height={25} alt="search" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-10 pr-4 py-4 bg-(--color2) text-(--color6) rounded-xl hover:bg-(--color4) focus:bg-(--color4)"
                    />
                </div>

            </div>
            <div className="flex h-full">
                <div className="grid grid-cols-4 w-full">
                    <div className="flex flex-col gap-y-2 col-span-4 md:col-span-1 mr-3">
                        <p>Sort by</p>
                        <div className="relative  rounded-xl border border-(--color2) w-full max-w-80 hover:bg-(--color2) ">
                            <select className="appearance-none w-full focus:bg-(--color2) px-4 py-2"
                                value={sortBy} onChange={(e) => setSortBy(e.target.value as SortBy)}>
                                <option value="population_desc">Population ↓</option>
                                <option value="population_asc">Population ↑</option>
                                <option value="name_desc">Name Z-A</option>
                                <option value="name_asc">Name A-Z</option>
                                <option value="area_desc">Area ↓</option>
                                <option value="area_asc">Area ↑</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                                <Image src={'/Expand_down.svg'} width={20} height={20} alt="arrow"></Image>
                            </div>
                        </div>
                        <p>Regions</p>
                        <div className="flex flex-wrap gap-3 mb-8">

                            {REGIONES.map((region) => {
                                const activa = regionesActivas.includes(region)
                                return (
                                    <button
                                        key={region}
                                        onClick={() => toggleRegion(region)}
                                        className={`px-3 py-1 rounded ${activa} rounded-xl`}
                                    >
                                        {region}
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                    <div className="col-span-4 md:col-span-3">
                        <div className="w-full overflow-auto max-h-140">
                            <table className="table-fixed w-full border-separate border-spacing-y-4">
                                <thead>
                                    <tr>
                                        <th className="border-b border-(--color2) pb-4 text-start">Flag</th>
                                        <th className="border-b border-(--color2) pb-4 text-start">Name</th>
                                        <th className="border-b border-(--color2) pb-4 text-start">Population</th>
                                        <th className="border-b border-(--color2) pb-4 text-start">Area(km²)</th>
                                        <th className="border-b border-(--color2) pb-4 text-start hidden md:table-cell">Region</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paisesBuscados
                                        .filter((pais: any) => pais.cioc)
                                        .map((pais: any) => (
                                            <tr key={pais.cioc} className="">
                                                <td className="flex">
                                                    <Link href={`/${pais.cioc}`}>
                                                        <img
                                                            className="rounded-md object-cover w-15 h-10"
                                                            src={pais.flags?.svg || '/default-flag.svg'}  // Valor por defecto en caso de no tener bandera
                                                            alt="bandera"
                                                        />
                                                    </Link>
                                                </td>
                                                <td className="truncate">
                                                    <Link href={`/${pais.cioc}`}>
                                                        {pais.name?.common || 'Nombre no disponible'}  {/* Valor por defecto si no existe el nombre */}
                                                    </Link>
                                                </td>
                                                <td className="">
                                                    {pais.population ? pais.population.toLocaleString() : 'Población no disponible'}
                                                </td>
                                                <td className="">
                                                    {pais.area ? pais.area.toLocaleString() : 'Área no disponible'}
                                                </td>
                                                <td className="hidden md:table-cell">
                                                    {pais.region || 'Región no disponible'}
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}