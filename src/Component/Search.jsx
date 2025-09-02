import { useSearchParams } from "react-router-dom";

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();

    const tab = searchParams.get('tab') || '0';

  const handleClick= () => {
    setSearchParams({ tab: '1' });
  };

  return (
    <div>
      <p>Current Tab: {tab}</p>
      <button onClick={handleClick}>Change Tab</button>
    </div>
  );
}
export default Search;