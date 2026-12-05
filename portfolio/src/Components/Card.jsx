import React from "react";

const Card = ({ pTags, pTitle, onClick, pOverView, pImage }) => {
  const tags = pTags;

  return (
    <div
      className="rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer flex flex-col"
      onClick={onClick}
    >
      {pImage && (
        <div className="aspect-video overflow-hidden bg-gray-100">
          <img
            src={pImage}
            alt={`${pTitle} preview`}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{pTitle}</div>
        <p className="text-gray-700 text-base">{pOverView}</p>
      </div>

      <div className="mt-auto px-6 pt-4 pb-4 flex flex-wrap gap-2">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Card;
