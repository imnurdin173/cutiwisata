import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Property } from "@/types/property";

export default function PropertyTable() {
  // const {items, selectedIds, selectionState, toggleOne, toggleAll, toggleStatus, deleteByIds} = useProperties(initialItems);
  return (
    <div className="space-y-3">
      <div className="rounded-md border-line bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">
                <Checkbox />
              </TableHead>
              <TableHead>Nama Layanan & Properti</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
                <TableCell>
                    <Checkbox />
                </TableCell>
                <TableCell>Villa Kancil</TableCell>
                <TableCell>penginapan</TableCell>
                <TableCell>23</TableCell>
                <TableCell>tersedia</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
