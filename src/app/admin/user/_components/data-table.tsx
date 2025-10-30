"use client";

import { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table";
import { CreateUser } from "@/app/admin/user/_components/create-user";
import { UserDataTableActions } from "@/app/admin/user/_components/user-data-table-actions";
import { api } from "@/trpc/react";
import { type UserWithRole } from "better-auth/plugins/admin";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
} from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export type UserDataTableType = {
  id: string;
  name?: string | null;
  image?: string | null;
  banned?: boolean | null;
  role?: "admin" | "user" | null;
  email?: string | null;
};

const columns: ColumnDef<UserWithRole>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <div className="flex w-full min-w-8 items-center justify-center">
        <Checkbox
          checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
          onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex w-full min-w-8 items-center justify-center">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={value => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "image",
    header: () => <div className="flex w-full min-w-14 items-center justify-center">Image</div>,
    cell: ({ row }) => {
      const image = row.original.image;

      return (
        <div className="flex w-full min-w-14 items-center justify-center">
          <Image
            src={image ?? "https://via.placeholder.com/40"} // TODO
            alt={row.original.name ?? "User"}
            className="h-8 w-8 rounded-full"
            width={40}
            height={40}
          />
        </div>
      );
    },
  },
  {
    accessorKey: "name",
    header: () => <div className="text-left">Name</div>,
    cell: ({ row }) => <div className="w-full text-left">{row.getValue("name") ?? "N/A"}</div>,
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          size={"icon"}
          className="pl-5!"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email") ?? "N/A"}</div>,
  },
  {
    accessorKey: "role",
    header: ({ column }) => (
      <div className="flex w-full items-center justify-center">
        <Button variant="ghost" size={"icon"} onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Role
          <ArrowUpDown />
        </Button>
      </div>
    ),
    cell: ({ row }) => {
      const role = row.original.role;

      return <div className="flex w-full justify-center">{role === "admin" ? <Badge>Admin</Badge> : "User"}</div>;
    },
  },
  {
    accessorKey: "banned",
    header: ({ column }) => (
      <div className="flex w-full items-center justify-center">
        <Button variant="ghost" size={"icon"} onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Banned
          <ArrowUpDown />
        </Button>
      </div>
    ),
    cell: ({ row }) => {
      const banned = row.original.banned;
      return <div className="text-center">{banned ? <Badge variant="destructive">Yes</Badge> : "No"}</div>;
    },
  },
  {
    id: "actions",
    header: () => <div className="flex w-full items-center justify-center">Actions</div>,
    enableHiding: false,
    cell: ({ row }) => {
      const UserData = row.original;

      return (
        <UserDataTableActions
          isBanned={UserData.banned ?? false}
          userId={UserData.id}
          role={(UserData.role as "admin" | "user") ?? "user"}
        />
      );
    },
  },
];

export function UserDataTable() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(30);
  const [rowSelection, setRowSelection] = useState({});

  const {
    data: usersList,
    isLoading,
    isRefetching,
  } = api.user.getUsersList.useQuery({
    limit: pageSize,
    offset: pageIndex * pageSize,
  });

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: usersList?.users ?? [],
    columns,
    pageCount: Math.ceil((usersList?.total ?? 0) / pageSize),
    manualPagination: true,
    onPaginationChange: updater => {
      const newPaginationState = typeof updater === "function" ? updater({ pageIndex, pageSize }) : updater;
      setPageIndex(newPaginationState.pageIndex);
      setPageSize(newPaginationState.pageSize);
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination: {
        pageIndex,
        pageSize,
      },
    },
  });

  return (
    <div className="w-full">
      <div className="flex items-center justify-between py-4">
        <InputGroup className="max-w-md">
          <InputGroupInput
            onChange={event => table.getColumn("email")?.setFilterValue(event.target.value)}
            value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
            placeholder="Type to search..."
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton variant="outline">
              <Search size={14} className="mr-1" /> Search
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>

        <div className="flex items-center justify-end">
          <div className="flex items-center gap-2">
            <CreateUser />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="ml-auto">
                  Columns <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {table
                  .getAllColumns()
                  .filter(column => column.getCanHide())
                  .map(column => {
                    return (
                      <DropdownMenuCheckboxItem
                        key={column.id}
                        className="capitalize"
                        checked={column.getIsVisible()}
                        onCheckedChange={value => column.toggleVisibility(!!value)}
                      >
                        {column.id}
                      </DropdownMenuCheckboxItem>
                    );
                  })}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading || isRefetching ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  <span className="flex w-full items-center justify-center">
                    <Spinner />
                  </span>
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s)
          selected.
        </div>
        <div className="flex items-center space-x-6 lg:space-x-8">
          <div className="flex w-[100px] items-center justify-center text-sm font-medium">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(0)}
              disabled={!table.getCanPreviousPage() || isRefetching}
            >
              <span className="sr-only">Go to first page</span>
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage() || isRefetching}
            >
              <span className="sr-only">Go to previous page</span>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="h-8 w-8 p-0"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage() || isRefetching}
            >
              <span className="sr-only">Go to next page</span>
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              className="hidden h-8 w-8 p-0 lg:flex"
              onClick={() => table.setPageIndex(table.getPageCount() - 1)}
              disabled={!table.getCanNextPage() || isRefetching}
            >
              <span className="sr-only">Go to last page</span>
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
