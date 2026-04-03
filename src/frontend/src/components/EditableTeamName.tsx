import { Pencil } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface EditableTeamNameProps {
  name: string;
  onSave: (newName: string) => void;
  className?: string;
  inputClassName?: string;
}

export function EditableTeamName({
  name,
  onSave,
  className,
  inputClassName,
}: EditableTeamNameProps) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(name);
  }, [name]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    const trimmed = value.trim();
    if (trimmed && trimmed !== name) {
      onSave(trimmed);
    } else {
      setValue(name);
    }
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") {
            setValue(name);
            setEditing(false);
          }
        }}
        className={
          inputClassName ??
          "bg-transparent border-b border-score-orange/60 outline-none text-white font-display font-bold text-center w-full"
        }
        maxLength={24}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      className={`group flex items-center gap-2 cursor-pointer ${className ?? ""}`}
    >
      <span>{name}</span>
      <Pencil className="w-3.5 h-3.5 opacity-0 group-hover:opacity-50 transition-opacity" />
    </button>
  );
}
