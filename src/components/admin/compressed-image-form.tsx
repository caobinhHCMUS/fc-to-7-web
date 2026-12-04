"use client";

import { useRef, useState, useTransition, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { compressImage } from "@/lib/compressImage";

type CompressedImageFormProps = {
  action: (formData: FormData) => Promise<void>;
  children: ReactNode;
  submitLabel: string;
  busyLabel?: string;
  pendingLabel?: string;
  className?: string;
  style?: CSSProperties;
  submitStyle?: CSSProperties;
};

export function CompressedImageForm({
  action,
  children,
  submitLabel,
  busyLabel = "Đang nén ảnh…",
  pendingLabel = "Đang lưu…",
  className,
  style,
  submitStyle,
}: CompressedImageFormProps) {
  const [pending, startTransition] = useTransition();
  const [compressing, setCompressing] = useState(false);
  const [compressionError, setCompressionError] = useState<string | null>(null);
  const submitting = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || submitting.current) return;
    submitting.current = true;

    const formData = new FormData(event.currentTarget);
    const files = Array.from(formData.entries()).filter(
      (entry): entry is [string, File] => entry[1] instanceof File && entry[1].size > 0,
    );

    setCompressionError(null);
    setCompressing(files.length > 0);
    try {
      for (const [fieldName, file] of files) {
        const compressed = await compressImage(file);
        formData.set(fieldName, compressed, compressed.name);
      }
    } catch (error) {
      setCompressionError(error instanceof Error ? error.message : "Không thể nén ảnh đã chọn.");
      submitting.current = false;
      setCompressing(false);
      return;
    }

    setCompressing(false);
    startTransition(async () => {
      try {
        await action(formData);
      } finally {
        submitting.current = false;
      }
    });
  }

  return (
    <form action={action} className={className} onChange={() => setCompressionError(null)} onSubmit={handleSubmit} style={style}>
      {children}
      {compressionError && <p className="form-error full" role="alert">{compressionError}</p>}
      <button type="submit" className="red-button" disabled={pending || compressing} style={submitStyle}>
        {compressing ? busyLabel : pending ? pendingLabel : submitLabel}
      </button>
    </form>
  );
}
