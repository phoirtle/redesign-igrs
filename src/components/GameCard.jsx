import vector1 from "../assets/Vector-1.png";
import vector2 from "../assets/Vector-2.png";
import vector3 from "../assets/Vector-3.png";
import vector4 from "../assets/Vector-4.png";
import vector5 from "../assets/Vector-5.png";

const RATING_VECTORS = {
  "SU": vector1,
  "3+": vector2,
  "7+": vector3,
  "13+": vector4,
  "18+": vector5,
};

const GameCard = ({ title, genres, platforms, rating, image }) => {
  const ratingAsset = RATING_VECTORS[rating] || vector1;

  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-[20px] shadow-lg transition-transform duration-300 hover:-translate-y-2 group">
      {/* thumbnail game */}
      <img 
        src={image} 
        alt={title} 
        className="absolute inset-0 h-full w-full object-cover transition-scale duration-500 group-hover:scale-105"
      />
      
      {/* gradasi */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-left">
        <div className="pr-2">
          <h3 className="text-base font-black leading-tight text-white line-clamp-1">
            {title}
          </h3>
          <p className="mt-1 text-[11px] font-medium text-slate-300 line-clamp-1">
            {genres}
          </p>
          <p className="text-[10px] font-bold text-slate-400 mt-0.5 line-clamp-1">
            {platforms}
          </p>
        </div>

        <div className="shrink-0">
          <img 
            src={ratingAsset} 
            alt={`Rating IGRS ${rating}`} 
            className="h-14 w-14 object-contain drop-shadow-md"
          />
        </div>
      </div>
    </div>
  );
};

export default GameCard;