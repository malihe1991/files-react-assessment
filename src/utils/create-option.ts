import type { FolderItem, FolderOption } from "~/components/Folder/Folder.type";

export const createOption = (
  label: string,
  message: string | ((item: FolderItem) => string)
): FolderOption => {
  return {
    label,
    onClick: (item: FolderItem) => {
      const alertMessage = typeof message === "function" ? message(item) : message;
      alert(alertMessage);
    },
  };
};
