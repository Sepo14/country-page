

export default async function DataFetcher() {

  const res = await fetch('https://restcountries.com/v3.1/all?fields=population,name,area,region,flags,cioc,cca3?sort=population')

  if (!res.ok) {
    throw new Error('Error al obtener paises')
  }

  return res.json()

}