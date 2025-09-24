import { Link } from "react-router-dom";

const NFTCard = ({ nft }) => (
  <div className="bg-white shadow-md rounded-lg overflow-hidden hover:scale-105 transition">
    <img src={nft.image} alt={nft.name} className="w-full h-48 object-cover" />
    <div className="p-4">
      <h3 className="text-lg font-semibold">{nft.name}</h3>
      <p className="text-sm text-gray-600">{nft.artist}</p>
      <p className="text-accent font-bold">{nft.price}</p>
      <Link to={'/nft/${nft.id}'} className="text-primary underline text-sm">View Details</Link>
    </div>
  </div>
);

export default NFTCard;