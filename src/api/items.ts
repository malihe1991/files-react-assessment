import type { FolderItem } from "~/components/Folder/Folder.type";

export const fetchItems = async (): Promise<FolderItem[]> => {
  const res = await fetch("/items.json");
  const data = await res.json();
  return data.items || [];
};

export const fetchFavorites = async (): Promise<FolderItem[]> => {
  const res = await fetch("/favorites.json");
  const data = await res.json();
  return data.items || [];
};
