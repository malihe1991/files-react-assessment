import { useState, useMemo } from "react";
import { Table, Loader, Center, Text } from "@mantine/core";
import InfiniteScroll from "react-infinite-scroll-component";
import { FolderActions } from "../FolderActions";
import { formatDateTime } from "~/utils";
import { TABLE_ITEMS_PER_PAGE } from "~/constants";
import type { TableViewProps } from "../Folder.type";

export const TableView = ({ items, options }: TableViewProps) => {
  const [displayCount, setDisplayCount] = useState(TABLE_ITEMS_PER_PAGE);

  const displayedItems = useMemo(() => {
    return items?.slice(0, displayCount) || [];
  }, [items, displayCount]);

  const hasMore = useMemo(() => {
    return (items?.length || 0) > displayCount;
  }, [items?.length, displayCount]);

  const fetchMoreData = () => {
    setTimeout(() => {
      setDisplayCount((prev) => prev + TABLE_ITEMS_PER_PAGE);
    }, 500);
  };

  const rows = displayedItems.map((item) => (
    <Table.Tr key={item.id}>
      <Table.Td>{item.id}</Table.Td>
      <Table.Td>{item.name}</Table.Td>
      <Table.Td>{item.type}</Table.Td>
      <Table.Td>{formatDateTime(item.createdAt)}</Table.Td>
      <Table.Td>{formatDateTime(item.updatedAt)}</Table.Td>
      <Table.Td>
        {options && <FolderActions item={item} options={options} />}
      </Table.Td>
    </Table.Tr>
  ));

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <InfiniteScroll
      dataLength={displayedItems.length}
      next={fetchMoreData}
      hasMore={hasMore}
      loader={
        <Center py="md">
          <Loader size="sm" />
        </Center>
      }
      endMessage={
        <Center py="md">
          <Text size="sm" c="dimmed">
            No more items to load
          </Text>
        </Center>
      }
    >
      <Table.ScrollContainer minWidth={900}>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>ID</Table.Th>
              <Table.Th>Name</Table.Th>
              <Table.Th>Type</Table.Th>
              <Table.Th>Created At</Table.Th>
              <Table.Th>Updated At</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>

          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </InfiniteScroll>
  );
};
