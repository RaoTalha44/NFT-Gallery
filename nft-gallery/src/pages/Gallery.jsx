import { useState } from "react";
import { nftData } from "../data/nftData";
import NFTCard from "../components/NFTCard";

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("name");

  const filteredNFTs = nftData
    .filter(nft => filter === "All" || nft.category === filter)
    .sort((a, b) => sort === "price"
      ? parseFloat(a.price) - parseFloat(b.price)
      : a.name.localeCompare(b.name)
    );

  return (
    <div className="p-6 bg-background min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-primary">NFT Gallery</h1>
      {/* Filter & Sort UI */}
      <div className="flex gap-4 mb-6">
        <select onChange={e => setFilter(e.target.value)} className="p-2 border rounded">
          <option>All</option>
          <option>Abstract</option>
          <option>Sci-Fi</option>
        </select>
        <select onChange={e => setSort(e.target.value)} className="p-2 border rounded">
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
        </select>
      </div>
      {/* NFT Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredNFTs.map(nft => <NFTCard key={nft.id} nft={nft} />)}
      </div>
    </div>
  );
};

export default Gallery;