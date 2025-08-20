import { useGlobalContex } from "../hooks/useGlobalContex";
import { formatPrice } from "../utils";

function Dessert({ dessert }) {
  const { yourCart, dispatch } = useGlobalContex();
  let isAdded = yourCart.find((item) => item.id === dessert.id);

  return (
    <div className="card">
      <picture>
        <source
          media="(min-width: 400px)"
          srcSet={dessert.image.mobile}
          width={327}
          height={240}
        />
        <source
          media="(min-width: 600px)"
          srcSet={dessert.image.tablet}
          width={213}
          height={212}
        />
        <source
          media="(min-width: 996px)"
          srcSet={dessert.image.desktop}
          width={250}
          height={240}
        />
        <img
          className="pictures"
          src={dessert.image.thumbnail}
          alt={dessert.name}
        />
      </picture>

      <div className="card__buttons">
        {!isAdded && (
          <button
            className="btn card__add"
            onClick={() =>
              dispatch({ type: "ADD_TO_CART", payload: { ...dessert, amount: 1 } })
            }
          >
            <img src="./images/add.svg" alt="" width={20} height={20} />
            <span>Add to cart</span>
          </button>
        )}

        {isAdded && (
          <div className="btn card__amount__buttons">
            <button
              className="card_amount__btn"
              onClick={() =>
                dispatch({ type: "DECREMENT_AMOUNT", payload: dessert.id })
              }
            >
              <svg
                width="10"
                height="2"
                viewBox="0 0 11 2"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.666687 0.375H10.6667V1.625H0.666687V0.375Z"
                  fill="white"
                />
              </svg>
            </button>

            <span className="card_amount">{isAdded.amount}</span>

            <button
              className="card_amount__btn"
              onClick={() =>
                dispatch({ type: "INCREMENT_AMOUNT", payload: dessert.id })
              }
            >
              <svg
                width="10"
                height="10"
                viewBox="0 0 11 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.6667 4.375H6.29169V0H5.04169V4.375H0.666687V5.625H5.04169V10H6.29169V5.625H10.6667V4.375Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="info">
        <h4 className="categories">{dessert.category}</h4>
        {dessert.name}
        <h4 className="price">{formatPrice(dessert.price)}</h4>
      </div>
    </div>
  );
}

export default Dessert;
