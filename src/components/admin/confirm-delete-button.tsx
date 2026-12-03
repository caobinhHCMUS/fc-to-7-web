"use client";

import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  formAction?: string | ((formData: FormData) => void | Promise<void>);
};

export function ConfirmDeleteButton({ children, onClick, ...props }: Props) {
  return (
    <button
      {...props}
      type="submit"
      onClick={(event) => {
        if (!window.confirm("Bạn có chắc chắn muốn xóa nội dung này? Thao tác này không thể hoàn tác.")) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
    >
      {children}
    </button>
  );
}
