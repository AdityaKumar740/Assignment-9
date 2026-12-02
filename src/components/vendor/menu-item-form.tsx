"use client";

import { ImagePlus, LoaderCircle, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ApprovalNotice } from "@/components/vendor/status-badges";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getValidationErrors,
  menuItemCreateSchema,
  type MenuItemInput,
} from "@/lib/menu-input";
import {
  MENU_CATEGORIES,
  type MenuItem,
} from "@/lib/menu";
import { cn } from "@/lib/utils";

interface FormValues {
  itemName: string;
  category: string;
  description: string;
  price: string;
  location: string;
  images: string[];
  isAvailable: boolean;
}

function getInitialValues(item?: MenuItem): FormValues {
  return {
    itemName: item?.itemName ?? "",
    category: item?.category ?? MENU_CATEGORIES[0].name,
    description: item?.description ?? "",
    price: item ? String(item.price) : "",
    location: item?.location ?? "",
    images: item?.images.length ? item.images : [""],
    isAvailable: item?.isAvailable ?? true,
  };
}

export function MenuItemForm({
  mode,
  initialItem,
  onSubmit,
  submitLabel,
}: {
  mode: "create" | "edit";
  initialItem?: MenuItem;
  onSubmit: (input: MenuItemInput) => Promise<void>;
  submitLabel: string;
}) {
  const [values, setValues] = useState<FormValues>(() => getInitialValues(initialItem));
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);

  function updateValue<Key extends keyof FormValues>(key: Key, value: FormValues[Key]) {
    setValues((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      if (!current[key]) {
        return current;
      }
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function updateImage(index: number, value: string) {
    setValues((current) => ({
      ...current,
      images: current.images.map((image, imageIndex) =>
        imageIndex === index ? value : image,
      ),
    }));
    setFieldErrors((current) => {
      if (!current.images) {
        return current;
      }
      const next = { ...current };
      delete next.images;
      return next;
    });
  }

  function addImage() {
    setValues((current) => ({
      ...current,
      images: current.images.length >= 6 ? current.images : [...current.images, ""],
    }));
  }

  function removeImage(index: number) {
    setValues((current) => ({
      ...current,
      images:
        current.images.length <= 1
          ? current.images
          : current.images.filter((_, imageIndex) => imageIndex !== index),
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const parsed = menuItemCreateSchema.safeParse({
      ...values,
      price: Number(values.price),
      images: values.images.map((image) => image.trim()).filter(Boolean),
    });

    if (!parsed.success) {
      setFieldErrors(getValidationErrors(parsed.error));
      setFormError("Please fix the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setPending(true);

    try {
      await onSubmit(parsed.data);
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "We could not save this menu item.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
      {initialItem && (
        <ApprovalNotice
          status={initialItem.status}
          rejectionReason={initialItem.rejectionReason}
        />
      )}

      <div className="rounded-card border border-ink/[0.07] bg-white p-5 shadow-card sm:p-6">
        <h2 className="font-display text-xl font-bold text-ink">Item details</h2>
        <p className="mt-1 text-sm text-ink/55">
          Tell customers what makes this dish worth ordering.
        </p>

        <div className="mt-5 grid gap-4">
          <Input
            name="itemName"
            label="Item name"
            value={values.itemName}
            onChange={(event) => updateValue("itemName", event.target.value)}
            placeholder="e.g. Margherita Classica"
            maxLength={100}
            error={fieldErrors.itemName}
            required
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-bold text-ink" htmlFor="item-category">
                Category
              </label>
              <Select
                value={values.category}
                onValueChange={(value) => updateValue("category", value)}
              >
                <SelectTrigger id="item-category" aria-label="Menu category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MENU_CATEGORIES.map((category) => (
                    <SelectItem key={category.name} value={category.name}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldErrors.category && (
                <p className="text-xs text-red" role="alert">
                  {fieldErrors.category}
                </p>
              )}
            </div>

            <Input
              name="price"
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0.01"
              max="10000"
              label="Price (USD)"
              value={values.price}
              onChange={(event) => updateValue("price", event.target.value)}
              placeholder="14.50"
              error={fieldErrors.price}
              required
            />
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-bold text-ink" htmlFor="item-description">
              Description
            </label>
            <textarea
              id="item-description"
              name="description"
              value={values.description}
              onChange={(event) => updateValue("description", event.target.value)}
              placeholder="Ingredients, preparation, and what makes it special…"
              rows={5}
              maxLength={2000}
              aria-invalid={Boolean(fieldErrors.description)}
              className={cn(
                "w-full resize-y rounded-xl border border-ink/15 bg-white px-3.5 py-3 text-sm text-ink shadow-sm outline-none transition placeholder:text-ink/40 focus:border-orange focus:ring-2 focus:ring-orange/20",
                fieldErrors.description && "border-red focus:border-red focus:ring-red/15",
              )}
              required
            />
            <div className="flex items-start justify-between gap-3">
              {fieldErrors.description ? (
                <p className="text-xs text-red" role="alert">
                  {fieldErrors.description}
                </p>
              ) : (
                <p className="text-xs text-ink/45">At least 10 characters.</p>
              )}
              <span className="shrink-0 text-xs text-ink/35">
                {values.description.length}/2000
              </span>
            </div>
          </div>

          <Input
            name="location"
            label="Location"
            value={values.location}
            onChange={(event) => updateValue("location", event.target.value)}
            placeholder="e.g. Downtown · 5th Avenue"
            maxLength={120}
            hint="Use the neighborhood and pickup area customers will recognize."
            error={fieldErrors.location}
            required
          />
        </div>
      </div>

      <div className="rounded-card border border-ink/[0.07] bg-white p-5 shadow-card sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange/15 text-[#8a4a12]">
            <ImagePlus size={19} />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Photos</h2>
            <p className="mt-1 text-sm text-ink/55">
              Add up to 6 image URLs. The first photo becomes the cover image.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          {values.images.map((image, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className="flex-1">
                <Input
                  type="url"
                  label={`Image URL ${index + 1}`}
                  value={image}
                  onChange={(event) => updateImage(index, event.target.value)}
                  placeholder="https://images.example.com/pizza.jpg"
                />
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="mt-7 shrink-0 text-ink/45 hover:text-red"
                onClick={() => removeImage(index)}
                disabled={values.images.length <= 1}
                aria-label={`Remove image ${index + 1}`}
              >
                <Trash2 size={16} />
              </Button>
            </div>
          ))}
        </div>

        {fieldErrors.images && (
          <p className="mt-3 text-xs text-red" role="alert">
            {fieldErrors.images}
          </p>
        )}

        {values.images.length < 6 && (
          <Button type="button" variant="outline" size="sm" className="mt-3" onClick={addImage}>
            <Plus size={14} />
            Add another image
          </Button>
        )}
      </div>

      <div className="rounded-card border border-ink/[0.07] bg-white p-5 shadow-card sm:p-6">
        <h2 className="font-display text-xl font-bold text-ink">Availability</h2>
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-ink/10 bg-cream/60 p-4">
          <input
            type="checkbox"
            checked={values.isAvailable}
            onChange={(event) => updateValue("isAvailable", event.target.checked)}
            className="mt-0.5 h-4 w-4 accent-red"
          />
          <span>
            <span className="block text-sm font-bold text-ink">Available for ordering</span>
            <span className="mt-1 block text-xs leading-5 text-ink/55">
              Turn this off to hide the item from customers without deleting it. You can change
              availability at any time from My Menu Items.
            </span>
          </span>
        </label>
      </div>

      {formError && (
        <p
          className="rounded-xl border border-red/15 bg-red/[0.05] px-4 py-3 text-sm font-semibold text-red"
          role="alert"
        >
          {formError}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/dashboard/menu"
          className={cn(buttonVariants({ variant: "outline" }), "w-full sm:w-auto")}
        >
          Cancel
        </Link>
        <Button type="submit" className="w-full sm:w-auto" disabled={pending}>
          {pending && <LoaderCircle size={16} className="animate-spin" />}
          {pending ? "Saving…" : submitLabel}
        </Button>
      </div>

      {mode === "edit" && initialItem?.status === "approved" && (
        <p className="text-center text-xs font-semibold text-ink/45">
          Saving changes to an approved item sends it back to pending review.
        </p>
      )}
    </form>
  );
}
