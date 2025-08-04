import Tag from "./Tag";

const Filters = ({ filters, onClick, isSelected }) => {
  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-4 max-h-[60vh] overflow-y-auto">
      <h3 className="text-sm font-medium text-white/70 mb-4 text-center">
        Filter
      </h3>
      <div className="flex flex-col gap-3">
        {filters.map((tag, index) => (
          <span
            key={index}
            className={`cursor-pointer hover:scale-105 transition-all duration-300 ease-in-out ${
              isSelected(tag)
                ? "scale-105 font-semibold drop-shadow-[0_0_3px_var(--secondary)]"
                : ""
            }`}
            onClick={() => onClick(tag)}
          >
            <Tag tag={tag} />
          </span>
        ))}
      </div>
    </div>
  );
};

export default Filters;