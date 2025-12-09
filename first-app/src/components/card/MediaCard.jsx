export default function MediaCard() {
  return (
    <div className="bg-gray-300 p-10 rounded-2xl flex space-x-5">
      <div className="w-2xl">
        <img
          className="w-full h-full"
          src="https://media.geeksforgeeks.org/wp-content/uploads/20240501164842/React-19-New-features-and-Updates.webp"
          alt="React.JS Image"
        ></img>
      </div>
      <div className="w-2xl">
        <h2 className="text-2xl font-bold">Card Title</h2>
        <p>Card Description</p>
      </div>
    </div>
  );
}
