import CountryDisplay from "./resources/country-display";
import DataFetcher from "./resources/fetch";

export default async function Home() {

  const paises = await DataFetcher()

  return (
    <main className="absolute top-1 flex items-end justify-center h-screen">
      <div className="flex justify-center h-7/10 w-full bg-(--color1) border border-(--color2) md:m-10 rounded-lg shadow-lg">
        <CountryDisplay paises={paises}/>
      </div>
    </main>
  );
}
