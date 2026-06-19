function ItemCard({ item }) {
  return (
    <div>
      <img height={50} src={item.images[0]} />
      <div style={{ display: "flex" }}>
        <h3>{item.name}</h3>
        <p>{item.price}</p>
        <p>좋아요 {item.favoriteCount}</p>
      </div>
    </div>
  );
}

export default ItemCard;
