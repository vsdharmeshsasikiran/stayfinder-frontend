import Button from "./Button.jsx";
function ListingCard({ title, location, price, rating, image }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden">
      <img src={image} alt={title} className="w-full h-56 object-cover" />

      <div className="p-5">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-600">{location}</p>

        <div className="mt-4 flex justify-between items-center">
          <span className="text-blue-600 font-bold">₹{price}/month</span>
          <span className="text-yellow-500">⭐ {rating}</span>
        </div>

        <Button className="w-full">View Details</Button>
      </div>
    </div>
  );
}

export default ListingCard;
