
import { useEffect, useState } from "react";
import type {
  FieldError,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

import { Input } from "@/components/ui/Input";

interface AnimatedPlaceholderInputProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  suggestions: string[];
  register: UseFormRegister<T>;
  error?: FieldError;
}

export function AnimatedPlaceholderInput<T extends FieldValues>({
  label,
  name,
  suggestions,
  register,
  error,
}: AnimatedPlaceholderInputProps<T>) {
  const [placeholder, setPlaceholder] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!suggestions.length) return;

    const currentText = suggestions[index % suggestions.length];

    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const animate = () => {
      if (!deleting) {
        charIndex++;
        setPlaceholder(currentText.slice(0, charIndex));

        if (charIndex === currentText.length) {
          deleting = true;
          timer = setTimeout(animate, 1000);
          return;
        }

        timer = setTimeout(animate, 100);
      } else {
        charIndex--;
        setPlaceholder(currentText.slice(0, charIndex));

        if (charIndex === 0) {
          setIndex((prev) => (prev + 1) % suggestions.length);
          return;
        }

        timer = setTimeout(animate, 45);
      }
    };

    timer = setTimeout(animate, 300);

    return () => clearTimeout(timer);
  }, [index, suggestions]);

  return (
    <Input
      label={label}
      placeholder={placeholder}
      {...register(name)}
      error={error?.message as string | undefined}
    />
  );
}
