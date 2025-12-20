import { Breadcrumbs, Anchor } from "@mantine/core";
import type { FolderNavigationProps } from "./Folder.type";

export const FolderNavigation = (props: FolderNavigationProps) => {
  return (
    <Breadcrumbs>
      <Anchor underline="never" size="xl">
        {props.title}
      </Anchor>
    </Breadcrumbs>
  );
};
