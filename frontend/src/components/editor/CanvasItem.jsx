import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { RotateCw, Square, Image as ImageIcon, User, CircleDollarSign, Type } from "lucide-react";
import { groundSvg, platformSvg } from "../../templates/CoinCollectorTemplate";

const snapToGrid = (value) => Math.round(value / 20) * 20;

export const CanvasItem = ({ id, type, x, y, width, height, rotation = 0, content, selected, onSelect, onDoubleClick, onResize, onRotate, onContentChange }) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({ id });

  const style = {
    position: "absolute",
    left: x,
    top: y,
    width,
    height,
    transform: transform 
      ? `translate(${transform.x}px, ${transform.y}px) rotate(${rotation}deg)` 
      : `rotate(${rotation}deg)`,
    zIndex: selected ? 50 : 10,
  };

  // Helper to safely parse content JSON
  const getParsedContent = () => {
    try {
      return content ? JSON.parse(content) : {};
    } catch {
      return { text: content }; // fallback for legacy text blocks
    }
  };

  const parsedData = getParsedContent();
  const imageUrl = parsedData.image_url;

  // Render visual based on type
  const renderContent = () => {
    if (imageUrl) {
      let displayUrl = imageUrl;
      // Upgrade wide ground platform visuals if using the 200x40 platform SVG
      if (type === "Platform" && width >= 400 && (imageUrl === platformSvg || imageUrl.includes('200 40'))) {
        displayUrl = groundSvg;
      }

      const isStretched = type === "Platform" || type === "Background" || type === "Obstacle";

      return (
        <img 
          src={displayUrl} 
          alt={type} 
          className={`w-full h-full ${isStretched ? "object-fill" : "object-contain"} drop-shadow-lg pointer-events-none`} 
        />
      );
    }
    
    // Legacy / Fallback renderings if no image_url exists
    if (type === "Text") {
      return (
        <div
          contentEditable={selected}
          suppressContentEditableWarning
          onMouseDown={(e) => { e.stopPropagation(); onSelect(id, e.shiftKey); }}
          onBlur={(e) => onContentChange(id, e.target.innerText)}
          className={`w-full h-full p-2 outline-none text-center flex items-center justify-center font-bold ${selected ? "text-white" : "text-slate-800"}`}
        >
          {content || "EDIT_TEXT"}
        </div>
      );
    }
    if (type === "Player") return <User className={selected ? "text-cyan-400" : "text-slate-400"} size={width/2} />;
    if (type === "Coin") return <CircleDollarSign className={selected ? "text-amber-400" : "text-amber-600"} size={width/2} />;
    if (type === "Platform" || type === "Button") return <Square className={selected ? "text-blue-400" : "text-slate-400"} size={width/2} />;
    if (type === "Background" || type === "Image") return <ImageIcon className={selected ? "text-blue-400" : "text-slate-400"} size={width/2} />;
    
    return <span className="text-[10px] font-bold text-slate-500 uppercase">{type}</span>;
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group border rounded-lg transition-shadow flex items-center justify-center
       ${selected 
          ? "ring-2 ring-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.4)] bg-transparent border-transparent" 
          : "bg-transparent border-transparent"} `}
    >
      <div 
        {...listeners} 
        {...attributes}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(id, e.shiftKey);
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          if (typeof onDoubleClick === 'function') onDoubleClick(id);
        }}
        className="absolute inset-0 cursor-move z-10 hover:bg-white/5 transition-colors rounded-lg touch-none"
      />

      <div className="relative z-20 pointer-events-none w-full h-full flex items-center justify-center overflow-hidden rounded-lg">
        {renderContent()}
      </div>

      {selected && (
        <>
          <div
            onPointerDown={(e) => {
              e.stopPropagation();
              const rect = e.currentTarget.parentElement.getBoundingClientRect();
              const centerX = rect.left + rect.width / 2;
              const centerY = rect.top + rect.height / 2;
              const onPointerMove = (ev) => {
                const angle = Math.atan2(ev.clientY - centerY, ev.clientX - centerX) * (180 / Math.PI);
                onRotate(id, Math.round(angle / 15) * 15);
              };
              const onPointerUp = () => {
                window.removeEventListener("pointermove", onPointerMove);
                window.removeEventListener("pointerup", onPointerUp);
              };
              window.addEventListener("pointermove", onPointerMove);
              window.addEventListener("pointerup", onPointerUp);
            }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 w-8 h-8 bg-black/80 backdrop-blur rounded-full border border-cyan-500 cursor-alias flex items-center justify-center shadow-[0_0_15px_#22d3ee] z-30 transition-transform hover:scale-110 text-cyan-400"
          >
            <RotateCw size={14} />
          </div>

          <div
            onPointerDown={(e) => {
              e.stopPropagation();
              const startX = e.clientX;
              const startY = e.clientY;
              const startWidth = width;
              const startHeight = height;
              const onPointerMove = (ev) => {
                const newWidth = snapToGrid(startWidth + (ev.clientX - startX));
                const newHeight = snapToGrid(startHeight + (ev.clientY - startY));
                onResize(id, Math.max(20, newWidth), Math.max(20, newHeight));
              };
              const onPointerUp = () => {
                window.removeEventListener("pointermove", onPointerMove);
                window.removeEventListener("pointerup", onPointerUp);
              };
              window.addEventListener("pointermove", onPointerMove);
              window.addEventListener("pointerup", onPointerUp);
            }}
            className="absolute -bottom-2 -right-2 w-5 h-5 bg-black/80 backdrop-blur rounded-full border border-cyan-500 cursor-se-resize shadow-[0_0_15px_#22d3ee] z-30 transition-transform hover:scale-110"
          />
        </>
      )}
    </div>
  );
};
