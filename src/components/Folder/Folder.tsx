import { useState } from "react";
import { Paper, Stack, Tabs } from "@mantine/core";
import { FolderNavigation } from "./FolderNavigation";
import type { FolderProps } from "./Folder.type";

export const Folder = (props: FolderProps) => {
  const [activeTab, setActiveTab] = useState<string | null>("grid");

  const { data, navTitle, gridView, tableView, options } = props;

  const ViewComponent = activeTab === "grid" ? gridView : tableView;

  return (
    <Paper p="md" m="lg">
      <FolderNavigation title={navTitle} />

      <Tabs
        my="lg"
        value={activeTab} 
        onChange={(val) => setActiveTab(val)}
      >
        <Tabs.List>
          <Tabs.Tab value="grid">Grid View</Tabs.Tab>
          <Tabs.Tab value="table">Table View</Tabs.Tab>
        </Tabs.List>
      </Tabs>

      <Stack>
        <ViewComponent items={data} options={options} />
      </Stack>
    </Paper>
  );
};
