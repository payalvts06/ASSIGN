import { useState, useEffect } from "react";

function Home() {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.adviceslip.com/advice")
      .then((res) => res.json())
      .then((data) => {
        setAdvice(data.slip.advice);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold mb-4">Random Advice</h1>
      {loading ? <p>Loading...</p> : <p className="text-lg">{advice}</p>}
    </div>
  );
}

export default Home;