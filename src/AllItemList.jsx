import ItemCard from "./ItemCard.jsx";

function AllItemList({ items }) {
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

export default AllItemList;
