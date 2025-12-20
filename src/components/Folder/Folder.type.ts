import type { FC } from "react";

export type FolderItem = {
  id: number;
  name: string;
  type: string;
  createdAt: string;
  updatedAt: string;
};

export type FolderOption = {
  label: string;
  onClick: (item: FolderItem) => void;
};

export type GridViewProps = {
  items: FolderItem[];
  options: FolderOption[];
};

export type TableViewProps = {
  items: FolderItem[];
  options: FolderOption[];
};

export type FolderProps = {
  data: Array<FolderItem>;
  navTitle: string;
  gridView: FC<GridViewProps>;
  tableView: FC<TableViewProps>;
  options: Array<FolderOption>;
};

export type FolderActionsProps = {
  item: FolderItem;
  options: FolderOption[];
};

export type FolderNavigationProps = {
  title: string;
};
