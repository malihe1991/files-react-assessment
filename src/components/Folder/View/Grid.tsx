import { useState, useMemo } from "react";
import { Card, Text, SimpleGrid, Group, Badge, Loader, Center } from "@mantine/core";
import InfiniteScroll from "react-infinite-scroll-component";
import { formatDateTime } from "~/utils";
import { GRID_ITEMS_PER_PAGE } from "~/constants";
import { FolderActions } from "../FolderActions";
import type { GridViewProps } from "../Folder.type";

export const GridView = ({ items, options }: GridViewProps) => {
  const [displayCount, setDisplayCount] = useState(GRID_ITEMS_PER_PAGE);

  const displayedItems = useMemo(() => {
    return items?.slice(0, displayCount) || [];
  }, [items, displayCount]);

  const hasMore = useMemo(() => {
    return (items?.length || 0) > displayCount;
  }, [items?.length, displayCount]);

  const fetchMoreData = () => {
    setTimeout(() => {
      setDisplayCount((prev) => prev + GRID_ITEMS_PER_PAGE);
    }, 500);
  };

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
      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 3, lg: 4 }}
        spacing="lg"
        verticalSpacing="lg"
      >
        {displayedItems.map((item) => (
          <Card
            key={item.id}
            shadow="sm"
            radius="md"
            padding="lg"
            withBorder
          >
            <Group justify="space-between" mb="xs">
              <Group gap="xs">
                <Text fw={600}>{item.name}</Text>

                <Badge
                  color={item.type === "folder" ? "blue" : "gray"}
                  variant="light"
                  radius="sm"
                >
                  {item.type}
                </Badge>
              </Group>

              {options && <FolderActions item={item} options={options} />}
            </Group>

            <Text size="sm" c="dimmed">
              Created: {formatDateTime(item.createdAt)}
            </Text>
            <Text size="sm" c="dimmed">
              Updated: {formatDateTime(item.updatedAt)}
            </Text>
          </Card>
        ))}
      </SimpleGrid>
    </InfiniteScroll>
  );
};
