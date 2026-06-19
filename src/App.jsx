import { useCallback, useEffect, useState } from "react";
import BestItemList from "./BestItemList.jsx";
import AllItemList from "./AllItemList";

const BASE_URL = "https://panda-market-api.vercel.app/products";

function App() {
  // ItemList
  const [pageSize, setPageSize] = useState(10);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [orderBy, setOrderBy] = useState("recent");
  const [itemList, setItemList] = useState([]);
  const handleLoad = async () => {
    const url = new URL(BASE_URL);
    url.searchParams.append("orderBy", orderBy);
    url.searchParams.append("page", page);
    url.searchParams.append("pageSize", pageSize);
    url.searchParams.append("keyword", keyword);

    const response = await fetch(url);
    const data = await response.json();
    setItemList(data.list);
  };
  useEffect(() => {
    handleLoad({ orderBy, page, keyword, pageSize });
  }, [orderBy, page, keyword, pageSize]);

  const handleResize = () => {
    if (window.innerWidth < 768) {
      setPageSize(4);
    } else if (window.innerWidth >= 768 && window.innerWidth < 1024) {
      setPageSize(6);
    } else {
      setPageSize(10);
    }
  };

  useEffect(() => {
    addEventListener("resize", handleResize);
    return () => {
      removeEventListener("resize", handleResize);
    };
  }, []);

  // BestItemList
  // const [bestItemList, setBestItemList] = useState([]);
  // const fetchBestItemList = async () => {
  //   const response = await fetch(`${BASE_URL}?orderBy=favorite&pageSize=4`);
  //   const data = await response.json();
  //   setBestItemList(data.list);
  // };
  // useEffect(() => {
  //   fetchBestItemList();
  // }, []);

  return (
    <main>
      <section>
        <h2>베스트 상품</h2>
        {/* <BestItemList items={bestItemList} /> */}
      </section>
      <section>
        <h2>판매 중인 상품</h2>
        <input type="text" onInput={(e) => setKeyword(e.target.value)} />
        {Array.from({ length: 5 }).map((_, index) => (
          <button onClick={() => setPage(index + 1)} key={index}>
            {index + 1}
          </button>
        ))}
        <select
          defaultValue={orderBy}
          onChange={(e) => setOrderBy(e.target.value)}
        >
          <option value="recent">최신순</option>
          <option value="favorite">좋아요순</option>
        </select>
        <AllItemList items={itemList} />
      </section>
    </main>
  );
}

export default App;
