"use client";

import { GripVertical } from "lucide-react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { BlockKey } from "@prisma/client";

import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

import { BLOCK_LABELS } from "./block-labels";
import { useEditorStore, type EditorBlock } from "./store";

function SortableRow({ block }: { block: EditorBlock }) {
  const selected = useEditorStore((s) => s.selectedBlockKey === block.blockKey);
  const dirty = useEditorStore((s) => Boolean(s.dirty[block.blockKey]));
  const select = useEditorStore((s) => s.selectBlock);
  const setEnabled = useEditorStore((s) => s.setBlockEnabled);

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: block.blockKey });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.6 : 1,
      }}
      className={cn(
        "flex items-center gap-2 rounded-md border bg-card px-2 py-2",
        selected && "border-primary ring-1 ring-primary"
      )}
    >
      <button
        type="button"
        className="cursor-grab text-muted-foreground hover:text-foreground"
        aria-label="Перетащить"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => select(block.blockKey)}
        className="flex-1 text-left text-sm"
      >
        {BLOCK_LABELS[block.blockKey]}
        {dirty ? (
          <span className="ml-2 text-xs text-amber-600">• не сохранено</span>
        ) : null}
      </button>

      <Switch
        checked={block.enabled}
        onCheckedChange={(checked) => setEnabled(block.blockKey, checked)}
        aria-label="Показывать блок"
      />
    </div>
  );
}

export function BlockListPanel() {
  const blocks = useEditorStore((s) => s.blocks);
  const reorderBlocks = useEditorStore((s) => s.reorderBlocks);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const ids = blocks.map((b) => b.blockKey);
    const oldIdx = ids.indexOf(active.id as BlockKey);
    const newIdx = ids.indexOf(over.id as BlockKey);
    if (oldIdx === -1 || newIdx === -1) return;
    reorderBlocks(arrayMove(ids, oldIdx, newIdx));
  }

  return (
    <aside className="flex w-full flex-col gap-2 border-r bg-background p-3 sm:w-64">
      <h2 className="mb-1 px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Блоки
      </h2>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={blocks.map((b) => b.blockKey)}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-1.5">
            {blocks.map((b) => (
              <SortableRow key={b.blockKey} block={b} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </aside>
  );
}
