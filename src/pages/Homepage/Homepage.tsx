import { useEffect, useState } from "react";
import { Folder } from "~/components";
import { GridView, TableView } from "~/components/Folder/View/";
import { fetchItems } from "~/api";
import type { FolderItem } from "~/components/Folder/Folder.type";
import { HOMEPAGE_OPTIONS } from "~/constants";

export const Homepage = () => {
  const [data, setData] = useState<FolderItem[]>([]);

  const loadData = async () => {
    try {
      const items = await fetchItems();
      setData(items);
    } catch (error) {
      console.error("Error fetching items:", error);
      setData([]);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Folder
      navTitle="Homepage"
      data={data}
      gridView={GridView}
      tableView={TableView}
      options={HOMEPAGE_OPTIONS}
    />
  );
};
