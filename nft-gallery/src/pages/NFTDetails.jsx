import { useParams } from "react-router-dom";
import { nftData } from "../data/nftData";

const NFTDetails = () => {
  const { id } = useParams();
  const nft = nftData.find(item => item.id === parseInt(id));

  return (
    <div className="p-6 bg-background min-h-screen">
      <img src={nft.image} alt={nft.name} className="w-full max-w-md mx-auto rounded-lg" />
      <div className="mt-4 text-center">
        <h2 className="text-2xl font-bold text-primary">{nft.name}</h2>
        <p className="text-gray-600">{nft.artist}</p>
        <p className="text-accent font-bold">{nft.price}</p>
        <p className="mt-2 text-sm">{nft.description}</p>
      </div>
    </div>
  );
};

export default NFTDetails;