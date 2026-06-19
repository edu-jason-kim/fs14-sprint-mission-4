import ItemCard from "./ItemCard.jsx";

function BestItemList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <ItemCard item={item} />
        </li>
      ))}
    </ul>
  );
}

export default BestItemList;
