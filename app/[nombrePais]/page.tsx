import Link from "next/link"

export default async function Page({
  params,
}: {
  params: Promise<{ nombrePais: string }>
}) {
  const data = (await params).nombrePais
  const res = await fetch('https://restcountries.com/v3.1/alpha?codes=' + data)
  const pais = await res.json()
  const resborder = await fetch('https://restcountries.com/v3.1/alpha?codes=' + (pais[0].borders).join(","))
  const resborderjson = await resborder.json()
  const vecinos = resborderjson.map((pais: { name: { common: any }; flags: { svg: any }; cioc: { cioc: any } }) => ({ nombre: pais.name.common, bandera: pais.flags.svg, cioc: pais.cioc }))
  const moneda: any = Object.values(pais[0].currencies)[0]
  const datosvecinos: any = Object.values(vecinos)

  console.log(datosvecinos);

  return (
    <main className="absolute top-40 flex items-end justify-center mt-20 w-full">
      <div className="flex justify-center w-fit md:w-8/10 md:m-10 bg-(--color1) border border-(--color2)  rounded-lg shadow-lg">
        <div className="flex flex-col items-center w-full gap-3">
          <div className="flex relative justify-center w-full">
            <img className="absolute top-[-50] max-w-70 max-h-50 rounded-xl" src={pais[0].flags.png} alt={pais[0].name.common} />
          </div>
          <h2 className="mt-35 text-3xl font-bold">{pais[0].name.common}</h2>
          <h2>{pais[0].name.official}</h2>
          <div className="flex w-full justify-evenly">
            <div className="bg-(--color2) p-2 rounded-xl flex w-1/3 justify-evenly items-center gap-x-3">
              <p>Population</p>
              <hr className="border h-8 border-(--color1)" />
              <p>{pais[0].population}</p>
            </div>
            <div className="bg-(--color2) p-2 rounded-xl flex w-1/3 justify-evenly items-center gap-x-3">
              <p>Area (km²)</p>
              <hr className="border h-8 border-(--color1)" />
              <p>{pais[0].area}</p>
            </div>

          </div>
          <div className="w-full">
            <div className="flex border-t justify-between border-(--color2) p-5">
              <p>Capital</p>
              <p>{pais[0].capital}</p>
            </div>
            <div className="flex border-t justify-between border-(--color2) p-5">
              <p>Subregion</p>
              <p>{pais[0].subregion}</p>
            </div>
            <div className="flex border-t justify-between border-(--color2) p-5">
              <p>Languages</p>
              <p>{Object.values(pais[0].languages).join(", ")}</p>
            </div>
            <div className="flex border-t justify-between border-(--color2) p-5">
              <p>Currency</p>
              <p>{moneda.name}</p>
            </div>
            <div className="flex border-t justify-between border-(--color2) p-5">
              <p>Continent</p>
              <p>{pais[0].continents}</p>
            </div>
            <div className="border-t justify-between border-(--color2)">
              <p className="p-5">Neighbouring Countries</p>
              <div className="flex gap-5 px-5 pb-5 overflow-auto">
                {datosvecinos.slice(0, 5).map((pais: any) =>
                  <div className="flex flex-col justify-center items-center gap-y-1 " key={pais}>
                    <Link href={`/${pais.cioc}`}>
                      <img className="rounded-xl min-w-30 h-20" src={pais.bandera} alt={pais.nombre} />
                    </Link>
                    <Link href={`/${pais.cioc}`}>
                    {pais.nombre}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}