// import axios from "axios";
import { useEffect, useState } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      setIsPending(true);
      try {
        const req = await fetch(url);
        if (req.status !== 200) throw new Error(req.statusText);
        const result = await req.json();
        setData(result);
      } catch (error) {
        ("error");
        console.log(error.message);
        setError(error.message);
      } finally {
        setIsPending(false);
      }
    };
    getData();
  }, [url]);
  return { data, isPending, error };
};
