import React from "react";
import { useDraggable } from "@dnd-kit/core";

export const PaletteItem = ({ id, icon: Icon, image }) => {
  const { attributes, listeners, setNodeRef } = useDraggable({ id });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="flex flex-col items-center justify-center gap-2 p-4 bg-black/40 border border-white/10 rounded-xl hover:border-cyan-500 hover:bg-white/5 transition-all cursor-grab active:cursor-grabbing group shadow-[0_0_15px_transparent] hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
    >
      {image && typeof image === 'string' && image.startsWith('http') || image?.startsWith('data:') ? (
        <img src={image} alt={id} className="w-8 h-8 object-contain pointer-events-none drop-shadow-md group-hover:scale-110 transition-transform" />
      ) : Icon ? (
        <Icon className="text-white/40 group-hover:text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
      ) : null}
      
      <span className="text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">
        {id}
      </span>
    </div>
  );
};
