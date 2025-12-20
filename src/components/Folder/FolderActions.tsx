import { ActionIcon, Menu } from "@mantine/core";
import { IconDots } from "@tabler/icons-react";
import type { FolderActionsProps, FolderOption } from "./Folder.type";

export const FolderActions = (props: FolderActionsProps) => {
  const { item, options } = props;

  const handleClick = (option: FolderOption) => {
    option.onClick(item);
  };

  return (
    <Menu shadow="md" withArrow position="bottom-end">
      <Menu.Target>
        <ActionIcon variant="transparent">
          <IconDots size={24} />
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown>
        {options.map((option, index) => (
          <Menu.Item
            key={index}
            onClick={() => handleClick(option)}
          >
            {option.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
};
