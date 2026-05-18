// type Props = {}
import { useEffect, useState } from "react";
import useFetch from "../../hook/useFetch";

type Country = {
  name: { common: string };
  capital: string[];
  currencies: Record<string, { name: string; symbol: string }>;
};

const Home = () => {
  const { data, loading, error } = useFetch<Country[]>(
    "https://restcountries.com/v3.1/all?fields=name,capital,currencies",
  );
  const dataLength = Array.isArray(data) ? data.length : 0;
  const [search, setSearch] = useState("");
  const [previous, setPrev] = useState(0);
  const [choice, setChoice] = useState(10);
  const [next, setNext] = useState(choice);

  useEffect(() => {
    setPrev(0);
    setNext(choice);
    console.log(dataLength);
  }, [choice,dataLength]);

  const spliceddata = data ? data.slice(previous, next) : [];

  const filteredother = spliceddata?.filter((el) =>
    el.name.common.toLowerCase().startsWith(search.toLowerCase()),
  );

  const buttonNext = () => {
    setNext((prev) => prev < dataLength ? prev + choice : dataLength);
    setPrev((prev) => prev < dataLength - choice ? prev + choice : dataLength - choice);
  };

  const buttonPrev = () => {
    setPrev((prev) => Math.max(prev - choice, 0));
    setNext((prev) => Math.max(prev - choice, choice));
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <p>next : {next}</p>
      <p>prev : {previous}</p>
      <p></p>
      <button onClick={buttonPrev}>Prev</button>
      <button onClick={buttonNext}>Next</button>
   

      <select
        name="choice"
        onChange={(e) => setChoice(parseInt(e.target.value))}
      >
        <option>10</option>
        <option>5</option>
        <option>15</option>
        <option>20</option>
      </select>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredother?.map((country) => (
        <p key={country.name.common}>{country.name.common}</p>
      ))}
    </div>
  );
};

export default Home;