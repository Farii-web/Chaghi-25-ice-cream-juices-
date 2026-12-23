import { ImagePlus, Trash2, X } from 'lucide-react';
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import {
  ConcreteMenuCategory,
  CustomMenuItem,
  MENU_CATEGORIES,
  MenuCategory,
} from '../data/parlorData';

interface MenuItemModalProps {
  isOpen: boolean;
  initialCategory?: ConcreteMenuCategory;
  editingItem: CustomMenuItem | null;
  onClose: () => void;
  onSave: (item: Omit<CustomMenuItem, 'id' | 'createdAt'>, existingId?: string) => void;
}

function resizeImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('The selected file is not a valid image.'));
      img.onload = () => {
        const maxWidth = 960;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export function MenuItemModal({
  isOpen,
  initialCategory = MenuCategory.ICE_CREAM,
  editingItem,
  onClose,
  onSave,
}: MenuItemModalProps) {
  const [name, setName] = useState('');
  const [urduName, setUrduName] = useState('');
  const [category, setCategory] = useState<ConcreteMenuCategory>(initialCategory);
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState('');
  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (editingItem) {
      setName(editingItem.name);
      setUrduName(editingItem.urduName ?? '');
      setCategory(editingItem.category);
      setPrice(editingItem.price);
      setDescription(editingItem.description);
      setImageUrl(editingItem.imageUrl);
    } else {
      setName('');
      setUrduName('');
      setCategory(initialCategory);
      setPrice('');
      setDescription('');
      setImageUrl(undefined);
    }
    setError('');
    setImageError('');
  }, [isOpen, editingItem, initialCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setImageError('Please choose a valid image file (JPG, PNG, or WebP).');
      return;
    }

    if (file.size > 12 * 1024 * 1024) {
      setImageError('Image is too large. Please pick a photo under 12 MB.');
      return;
    }

    setImageError('');
    setUploading(true);
    try {
      const optimized = await resizeImageFile(file);
      setImageUrl(optimized);
    } catch (err) {
      setImageError(
        err instanceof Error ? err.message : 'Unable to process this photo.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter the menu item name.');
      return;
    }
    setError('');
    onSave(
      {
        name: trimmedName,
        urduName: urduName.trim() || undefined,
        category,
        price: price.trim(),
        description: description.trim(),
        imageUrl,
      },
      editingItem?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/80 bg-white/88 p-6 shadow-2xl backdrop-blur-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <h3
              id="menu-modal-title"
              className="font-display text-xl font-bold text-espresso-900"
            >
              {editingItem ? 'Edit Custom Item' : 'Add Menu Item'}
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Add an extra flavor, juice, shake, or seasonal item with its price and photo.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted hover:bg-surface-muted hover:text-espresso-900 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="item-name"
                className="block text-sm font-medium text-espresso-900"
              >
                Item Name <span className="text-red-600">*</span>
              </label>
              <input
                id="item-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dry Fruit Shake"
                className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-espresso-900 placeholder:text-ink-muted/65 focus:border-cobalt-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="item-urdu"
                className="block text-sm font-medium text-espresso-900"
              >
                Urdu Name (Optional)
              </label>
              <input
                id="item-urdu"
                type="text"
                dir="rtl"
                value={urduName}
                onChange={(e) => setUrduName(e.target.value)}
                placeholder="ڈرائی فروٹ شیک"
                className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm font-urdu text-espresso-900 placeholder:text-ink-muted/65 focus:border-cobalt-600 focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="-mt-2 text-xs font-medium text-red-700">{error}</p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="item-category"
                className="block text-sm font-medium text-espresso-900"
              >
                Category
              </label>
              <select
                id="item-category"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as ConcreteMenuCategory)
                }
                className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-espresso-900 focus:border-cobalt-600 focus:outline-none"
              >
                {MENU_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="item-price"
                className="block text-sm font-medium text-espresso-900"
              >
                Price (Rs.)
              </label>
              <input
                id="item-price"
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 350 or 140 / 180 / 220"
                className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-espresso-900 tabular-nums placeholder:text-ink-muted/65 focus:border-cobalt-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="item-desc"
              className="block text-sm font-medium text-espresso-900"
            >
              Description (Optional)
            </label>
            <textarea
              id="item-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Serving size, flavor notes, or details"
              className="mt-1.5 w-full resize-none rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-espresso-900 placeholder:text-ink-muted/65 focus:border-cobalt-600 focus:outline-none"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-espresso-900">
              Item Photo (Optional)
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {imageUrl ? (
              <div className="mt-1.5 overflow-hidden rounded-xl border border-hairline bg-surface-muted">
                <div className="relative aspect-[4/3] w-full">
                  <img
                    src={imageUrl}
                    alt={name || 'Selected menu item preview'}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-hairline px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs font-semibold text-cobalt-700 hover:underline"
                  >
                    Replace Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImageUrl(undefined);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="mt-1.5 flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-hairline bg-canvas px-4 py-6 text-center transition-colors hover:border-espresso-700 hover:bg-surface-muted disabled:opacity-60"
              >
                <ImagePlus className="h-6 w-6 text-ink-muted" aria-hidden="true" />
                <span className="text-sm font-medium text-espresso-900">
                  {uploading ? 'Processing photo...' : 'Upload your own photo'}
                </span>
                <span className="text-xs text-ink-muted">
                  JPG, PNG, or WebP from your phone or computer
                </span>
              </button>
            )}

            {imageError && (
              <p className="mt-1.5 text-xs font-medium text-red-700">{imageError}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-hairline pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-lg px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-espresso-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading}
              className="min-h-[42px] rounded-lg bg-espresso-900 px-5 py-2 text-sm font-semibold text-canvas transition-colors hover:bg-espresso-700 disabled:opacity-60"
            >
              {editingItem ? 'Save Changes' : 'Add to Menu'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
