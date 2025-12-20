import { useEffect, useState } from "react";
import { Folder } from "~/components";
import { GridView, TableView } from "~/components/Folder/View";
import { fetchFavorites } from "~/api";
import type { FolderItem } from "~/components/Folder/Folder.type";
import { FAVORITES_OPTIONS } from "~/constants";

export const Favorites = () => {
  const [data, setData] = useState<FolderItem[]>([]);

  const loadData = async () => {
    try {
      const items = await fetchFavorites();
      setData(items);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      setData([]);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Folder
      navTitle="Favorites"
      data={data}
      gridView={GridView}
      tableView={TableView}
      options={FAVORITES_OPTIONS}
    />
  );
};
