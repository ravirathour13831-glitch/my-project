import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useInView } from "react-intersection-observer";

function Cartoon() {
  const [cartoons, setCartoons] = useState([]);

  const { cartoonId } = useParams();
  const navigate = useNavigate();

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.9,
  });

  useEffect(() => {
    async function fetchCartoons() {
      const response = await fetch(
        "https://archive.org/advancedsearch.php?q=collection%3Aanimationandcartoons%20AND%20mediatype%3Amovies&fl[]=identifier&fl[]=title&rows=12&output=json"
      );

      const data = await response.json();

      setCartoons(data.response.docs);
      console.log(data)
    }

    fetchCartoons();
  }, []);

  return (
    <div>
      <h1>Cartoon Gallery</h1>

      {cartoonId ? (
        <h2>Selected Cartoon ID: {cartoonId}</h2>
      ) : (
        <div ref={ref}>
          {inView &&
          
            cartoons.map((item) => (
              <div
                key={item.identifier}
                onClick={() => navigate(`/cartoon/${item.identifier}`)}
                style={{
                  display: "inline-block",
                  width: "250px",
                  margin: "15px",
                  cursor: "pointer",
                }}
              >
                <img
                  src={`https://archive.org/services/img/${item.identifier}`}
                  alt={item.title}
                  width="200"
                />

                <h3>{item.title}</h3>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default Cartoon;