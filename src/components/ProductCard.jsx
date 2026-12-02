import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from './Cart/useCart';
import { formatCurrency } from '../lib/formatCurrency';
import { resolveImageUrl } from '../lib/adminApi';
import { useWishlist } from '../contexts/WishlistContext';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [justAdded, setJustAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);
  const isOutOfStock = product.in_stock === 0 || product.in_stock === false;

  const onToggleWishlist = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    const result = await toggleWishlist(product.id);
    if (result?.requiresLogin) {
      window.dispatchEvent(new CustomEvent('open-auth-modal'));
    }
  };

  const onAdd = () => {
    if (isOutOfStock) return;

    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      packaging: product.packaging || product.category || 'Standard',
      // Real colour name/code/swatch from the product, so the order (and the
      // admin screen) shows the shade instead of just the category.
      colorName: product.color_name || undefined,
      colorCode: product.color_code || undefined,
      swatchHex: product.swatch_hex || undefined,
      price: product.price,
      quantity: 1
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  const imageUrl = resolveImageUrl(product.image_url || product.image);
  const productLine = product.productLine || product.category || 'Featured product';
  const description = product.description || product.colorName || 'Ready for your next project.';
  // FIX: show the shared sub-category name (e.g. "Synthetic Enamel") as the
  // card heading instead of the specific product name (which often has the
  // color baked in, e.g. "Master Synthetic # 1 (Off White)"). Falls back to
  // the product name if sub_category is blank.
  const displayTitle = product.sub_category || product.name;

  return (
    // STABILITY FIX: the whole card used to move up 8px on hover (framer-motion). When
    // the mouse sat near the bottom edge the card moved away from the pointer, hover
    // ended, the card dropped back, hover started again... and the card shook.
    // Now the outer wrapper never moves (it owns the hover area) and only the
    // inner card lifts, and only on devices that really have a mouse.
    <div className="group h-full">
    <article className="h-full overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow duration-200 [@media(hover:hover)]:group-hover:shadow-md">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-bg-light p-2.5 sm:p-4">
          <button
            type="button"
            onClick={onToggleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute right-2 top-2 sm:right-3 sm:top-3 z-10 inline-flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-border bg-white text-primary shadow-sm transition-colors hover:bg-bg-light"
          >
            <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} className={wishlisted ? 'text-accent' : 'text-text-secondary'} />
          </button>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={displayTitle}
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-lg object-contain"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-sm text-text-secondary">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-lg bg-primary-100 text-accent">Img</div>
              <p>{productLine}</p>
              <p className="text-xs text-text-muted">{description}</p>
            </div>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-primary/40 flex items-center justify-center rounded-lg">
              <span className="text-white font-semibold text-sm bg-error px-3 py-1.5 rounded-md">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>
      <div className="p-3 sm:p-5">
        <div className="mb-2 sm:mb-4 flex items-center justify-between gap-2 sm:gap-3">
          <span className="rounded-md bg-primary-50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-primary-700">{product.brand}</span>
          <span className="text-xs sm:text-sm text-text-secondary truncate">{product.packagingLabel || product.packaging || product.category || 'Standard'}</span>
        </div>
        <Link to={`/products/${product.id}`}>
          <h2 className="line-clamp-2 text-sm sm:text-base font-semibold text-text-primary transition-colors group-hover:text-accent">{displayTitle}</h2>
        </Link>
        <p className="mt-1.5 sm:mt-3 line-clamp-2 text-xs sm:text-sm leading-5 sm:leading-6 text-text-secondary">{description}</p>
        {product.hasVariants ? (
          // Grouped product (has size/color variants) — a single price here
          // would be misleading since it depends on which variant the
          // customer picks, so send them to the product page to choose.
          <div className="mt-3 sm:mt-5">
            <Link
              to={`/products/${product.id}`}
              className="flex w-full items-center justify-center rounded-lg bg-accent px-3 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              View options
            </Link>
          </div>
        ) : (
          <div className="mt-3 sm:mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="text-sm sm:text-lg font-semibold text-text-primary">{product.price == null ? 'Call for Price' : formatCurrency(product.price)}</span>
            <button
              type="button"
              onClick={onAdd}
              disabled={isOutOfStock}
              className={`relative overflow-hidden rounded-lg px-3 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold transition-colors w-full sm:w-auto ${
                isOutOfStock
                  ? 'bg-slate-200 text-text-secondary cursor-not-allowed'
                  : 'bg-accent text-white hover:bg-accent-hover'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center gap-1.5"
                  >
                    <Check size={16} /> Added
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center gap-1.5"
                  >
                    {isOutOfStock ? 'Out of Stock' : (<><ShoppingCart size={15} /> Add to cart</>)}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        )}
      </div>
    </article>
    </div>
  );
}

export default ProductCard;