"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmDialog,
  DataTable,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  EmptyState,
  Input,
  LoadingSpinner,
  Modal,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
  Skeleton,
} from "@/components/ui";
import { useNotify } from "@/components/providers/toast-provider";
import { getHealthScoreMeta } from "@/utils/health-score.util";

type ServiceRow = {
  name: string;
  score: number;
};

const sampleRows: ServiceRow[] = [
  { name: "API Gateway", score: 92 },
  { name: "Billing Worker", score: 67 },
  { name: "Mail Queue", score: 32 },
];

export function UiShowcase() {
  const notify = useNotify();
  const [search, setSearch] = useState("");

  const columns = useMemo<ColumnDef<ServiceRow>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Service",
      },
      {
        accessorKey: "score",
        header: "Health Score",
        cell: ({ row }) => {
          const score = row.original.score;
          const meta = getHealthScoreMeta(score);
          return (
            <div className="flex items-center gap-2">
              <span>{score}</span>
              <Badge variant={meta.variant}>{meta.label}</Badge>
            </div>
          );
        },
      },
    ],
    []
  );

  const filteredRows = sampleRows.filter((row) =>
    row.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold">Starter UI Showcase</h1>
        <p className="text-sm text-muted-foreground">
          Use these components as a starting point and replace styles/content as needed.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Buttons, Input, Toast</CardTitle>
            <CardDescription>Basic actions and form primitives.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              placeholder="Search services..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => notify.success("Saved successfully.")}>Success</Button>
              <Button variant="secondary" onClick={() => notify.info("Heads up message.")}>
                Info
              </Button>
              <Button variant="outline" onClick={() => notify.warning("Warning message.")}>
                Warning
              </Button>
              <Button variant="destructive" onClick={() => notify.error("Something went wrong.")}>
                Error
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Modal, Confirm, Dropdown</CardTitle>
            <CardDescription>Interactive overlay and menu examples.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Modal>
              <ModalTrigger asChild>
                <Button variant="outline">Open Modal</Button>
              </ModalTrigger>
              <ModalContent>
                <ModalHeader>
                  <ModalTitle>Sample Modal</ModalTitle>
                  <ModalDescription>Edit this content for your own flow.</ModalDescription>
                </ModalHeader>
                <ModalFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>Continue</Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            <ConfirmDialog
              trigger={<Button variant="destructive">Delete Item</Button>}
              onConfirm={() => notify.success("Delete action confirmed.")}
            />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">Open Menu</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Loading States</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <LoadingSpinner label="Loading data..." />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-10 w-1/2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Empty State</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState title="No items" description="Create your first item to populate this section." />
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Data Table</CardTitle>
            <CardDescription>Sortable with basic pagination.</CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={filteredRows} />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
