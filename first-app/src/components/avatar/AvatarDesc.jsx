export default function AvatarDesc({src, alt}) {
  return (
    <>
      <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
        <img
          src={src}
          alt={alt}
          className="w-full h-full p-2 rounded-full"
        ></img>
      </div>
    </>
  );
}
