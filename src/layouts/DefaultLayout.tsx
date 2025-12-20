import { NavLink, Outlet } from "react-router-dom";
import { Paper, Stack, NavLink as MantineNavLink, Flex, Box } from "@mantine/core";
import { NAV_ITEMS } from "~/constants";

export const Sidebar = () => {
  return (
    <Paper withBorder p="lg" w="200px">
      <Stack gap="xs">
        {NAV_ITEMS.map((item) => (
          <MantineNavLink
            key={item.to}
            label={item.label}
            component={NavLink}
            to={item.to}
            variant="filled"
            styles={(theme) => ({
              root: {
                borderRadius: theme.radius.sm,
                border: `1px solid ${theme.colors.gray[3]}`,
              },
              body: {
                textAlign: "center",
              },
            })}
          />
        ))}
      </Stack>
    </Paper>
  );
};

export const DefaultLayout = () => {
  return (
    <Flex direction="row" w="100%" mih="100vh">
      <Sidebar />

      <Box p={30} flex={1}>
        <Outlet />
      </Box>
    </Flex>
  );
};
