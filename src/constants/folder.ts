import { createOption } from "~/utils/create-option";
import type { FolderItem, FolderOption } from "~/components/Folder/Folder.type";

const FOLDER_OPTIONS: Record<string, FolderOption> = {
  markAsFavorite: createOption("Mark as Favorite", "Marked as Favorite"),
  removeFromFavorites: createOption(
    "Remove from Favorites",
    (item: FolderItem) => `${item.name} removed from Favorites`
  ),
  openItemLocation: createOption("Open item location", "Opened"),
  share: createOption("Share", "Shared"),
  delete: createOption("Delete", "Deleted"),
};

export const HOMEPAGE_OPTIONS: FolderOption[] = [
  FOLDER_OPTIONS.markAsFavorite,
  FOLDER_OPTIONS.share,
  FOLDER_OPTIONS.delete,
];

export const FAVORITES_OPTIONS: FolderOption[] = [
  FOLDER_OPTIONS.removeFromFavorites,
  FOLDER_OPTIONS.openItemLocation,
  FOLDER_OPTIONS.share,
  FOLDER_OPTIONS.delete,
];

export const GRID_ITEMS_PER_PAGE = 12;

export const TABLE_ITEMS_PER_PAGE = 20;
