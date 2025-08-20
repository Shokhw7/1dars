import Desserts from "./components/Desserts";
import YourCart from "./components/YourCart";
import { useFetch } from "./hooks/useFetch";

function App() {
  const {
    data: desserts,
    error,
    isPending,
  } = useFetch("https://json-api.uz/api/project/dessertss/desserts");
  return (
    <div className="container">
      {isPending && (
        <div className="desserts">
          <h1 className="desserts__title">Loading...</h1>
        </div>
      )}
      {desserts && <Desserts desserts={desserts.data} />}
      <YourCart />
    </div>
  );
}

export default App;
