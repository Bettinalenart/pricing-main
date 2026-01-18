
const PriceCard = ({ data }: { data: any }) => {

  const cardClass = data.highlighted ? "card highlighted" : "card";

  return (
    <div className={cardClass}>
      <h3 className="title">{data.name}</h3>
      
      <h2 className="price">
        {data.pricePerMonth === 0 ? "Free" : `$${data.pricePerMonth}`}
      </h2>

      <ul className="features">
        {data.features.map((feature: string, index: number) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <button className="button">Try for Free</button>
    </div>
  );
};

export default PriceCard; 