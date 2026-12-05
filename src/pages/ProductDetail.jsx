import { useEffect, useState, useMemo } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ChevronUp, ChevronDown, Check, AlertCircle, Ban } from '../components/icons';
import { apiCached, resolveImageUrl } from '../lib/adminApi';
import { useCart } from '../components/Cart/useCart';
import { formatCurrency } from '../lib/formatCurrency';
import Accordion from '../components/Accordion';

// Product page: flat, black-and-white, minimal. One size row, one compact colour grid, quantity, full-width Add to Cart.
function ProductDetail() {
  const { productId } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [productVariants, setProductVariants] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColorId, setSelectedColorId] = useState(null);
  const [colorQuery, setColorQuery] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  useEffect(() => {
    let alive = true;
    setSelectedSize(null);
    setSelectedColorId(null);
    setColorQuery('');
    setQuantity(1);
    setMessage('');

    // Saved copy shows instantly; the fresh answer then REPLACES it, so a stock / photo change made by the
    // admin shows up here without a second refresh.
    const applyProducts = (products) => {
      const list = Array.isArray(products) ? products : [];
      const current = list.find((p) => String(p.id) === String(productId));

      if (current && current.parent_product_id) {
        const parent = list.find((p) => p.id === current.parent_product_id);
        if (parent) {
          setProduct(parent);
          setProductVariants(list.filter((p) => p.parent_product_id === current.parent_product_id));
        } else {
          setProduct(current);
          setProductVariants([current]);
        }
      } else if (current) {
        setProduct(current);
        const variants = list.filter((p) => p.parent_product_id === current.id);
        setProductVariants(variants.length > 0 ? variants : [current]);
      } else {
        setProduct(null);
      }
      setLoading(false);
    };

    apiCached('/api/products?inherit=1', (products) => {
      if (alive) applyProducts(products);
    }).catch((err) => {
      console.error('Failed to load product:', err);
      if (alive) {
        setProduct(null);
        setLoading(false);
      }
    });
    return () => {
      alive = false;
    };
  }, [productId]);

  // Unique sizes from variants
  const sizes = useMemo(() => {
    if (!productVariants) return [];
    return Array.from(new Set(productVariants.map((v) => v.packaging).filter(Boolean)));
  }, [productVariants]);

  // A size is always selected (first one that has stock), so colours of different sizes never get mixed together.
  useEffect(() => {
    if (!productVariants || selectedSize || sizes.length === 0) return;
    const firstInStock = sizes.find((size) => productVariants.some((v) => v.packaging === size && v.in_stock));
    setSelectedSize(firstInStock || sizes[0]);
  }, [productVariants, sizes, selectedSize]);

  // Colours of the selected size, one swatch per variant.
  const colors = useMemo(() => {
    if (!productVariants) return [];
    const filtered = selectedSize ? productVariants.filter((v) => v.packaging === selectedSize) : productVariants;
    const seen = new Set();
    const list = [];
    for (const v of filtered) {
      if (seen.has(v.id)) continue;
      seen.add(v.id);
      list.push({
        id: v.id,
        code: v.color_code || v.colorCode || '',
        name: v.color_name || v.colorName || '',
        hex: v.swatch_hex || v.swatchHex || '',
        inStock: Boolean(v.in_stock)
      });
    }
    return list;
  }, [productVariants, selectedSize]);

  // A colour is always selected (like a shade card): keep the same shade code when the size changes, else the first in-stock one.
  useEffect(() => {
    if (colors.length === 0) return;
    if (colors.some((c) => c.id === selectedColorId)) return;
    setSelectedColorId((prev) => {
      const previous = productVariants?.find((v) => v.id === prev);
      const previousCode = previous ? previous.color_code || previous.colorCode : null;
      const sameShade = previousCode ? colors.find((c) => c.code === previousCode) : null;
      return (sameShade || colors.find((c) => c.inStock) || colors[0]).id;
    });
  }, [colors, selectedColorId, productVariants]);

  const hasColors = colors.filter((c) => c.name || c.code).length > 0;
  const showColorGrid = colors.length > 1;
  const selectedColor = colors.find((c) => c.id === selectedColorId) || null;

  const visibleColors = useMemo(() => {
    const q = colorQuery.trim().toLowerCase();
    if (!q) return colors;
    return colors.filter((c) => `${c.name} ${c.code}`.toLowerCase().includes(q));
  }, [colors, colorQuery]);

  const currentVariant = useMemo(() => {
    if (!productVariants) return null;
    if (selectedColorId) {
      const exact = productVariants.find((v) => v.id === selectedColorId && (!selectedSize || v.packaging === selectedSize));
      if (exact) return exact;
    }
    const filtered = selectedSize ? productVariants.filter((v) => v.packaging === selectedSize) : productVariants;
    return filtered[0] || null;
  }, [productVariants, selectedSize, selectedColorId]);

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleAddToCart = () => {
    if (!currentVariant) {
      showMessage('Please select size and color', 'error');
      return;
    }
    if (!currentVariant.in_stock) {
      showMessage('This item is currently out of stock', 'error');
      return;
    }
    try {
      addItem({
        id: currentVariant.id,
        name: currentVariant.name || product.name,
        price: currentVariant.price,
        quantity,
        brand: currentVariant.brand || product.brand,
        packaging: currentVariant.packaging,
        colorName: currentVariant.color_name || currentVariant.colorName,
        // colorCode is passed so order emails/invoices show the shade-card number too.
        colorCode: currentVariant.color_code || currentVariant.colorCode,
        swatchHex: currentVariant.swatch_hex || currentVariant.swatchHex
      });
      showMessage('Added to cart', 'success');
    } catch (err) {
      showMessage('Failed to add to cart', 'error');
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-3 sm:px-6 sm:pt-12 lg:pb-16" aria-busy="true" aria-label="Loading product">
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-14">
          <div className="skeleton h-56 w-full sm:h-[26rem]" />
          <div className="space-y-4">
            <div className="skeleton h-4 w-24" />
            <div className="skeleton h-9 w-3/4" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-5/6" />
            <div className="skeleton mt-6 h-9 w-32" />
            <div className="flex gap-3 pt-3">
              <div className="skeleton h-12 w-28" />
              <div className="skeleton h-12 w-28" />
            </div>
            <div className="grid grid-cols-8 gap-2.5 pt-3">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="skeleton aspect-square" />
              ))}
            </div>
            <div className="skeleton mt-4 h-14 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const outOfStock = !currentVariant?.in_stock;
  const unitPrice = currentVariant?.price;
  const imageSrc = product.image_url || product.image;
  const colorLabel = selectedColor ? `${selectedColor.name}${selectedColor.code ? ` ${selectedColor.code}` : ''}`.trim() : '';

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-3 sm:px-6 sm:pt-12 lg:pb-16">
      <Helmet>
        <title>{product.name} | Fazal Paint Hardware</title>
        <meta name="description" content={product.description || product.name} />
      </Helmet>

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-14">
        {/* Image: its background takes the selected colour (white parts of the photo blend into it) */}
        <div
          className="flex items-center justify-center overflow-hidden rounded-none border border-border transition-colors duration-300 sm:rounded-xl lg:self-start"
          style={{ backgroundColor: selectedColor?.hex || '#EEE8DB' }}
        >
          {imageSrc ? (
            <img
              src={resolveImageUrl(imageSrc)}
              alt={product.name}
              decoding="async"
              className="h-56 w-full object-contain p-3 mix-blend-multiply sm:h-[26rem] sm:p-8"
            />
          ) : (
            <div className="flex h-56 w-full items-center justify-center text-sm text-[#5E6673] sm:h-[26rem]">No image</div>
          )}
        </div>

        <div>
          {product.brand && <p className="text-xs font-semibold uppercase tracking-wider text-[#5E6673]">{product.brand}</p>}
          <h1 className="mt-1 text-[28px] font-semibold leading-tight text-text-primary sm:text-4xl">{product.name}</h1>
          {product.description && <p className="mt-3 text-[15px] leading-7 text-[#5E6673]">{product.description}</p>}

          <p className="mt-5 text-[32px] font-normal leading-none text-[#222] sm:text-4xl">
            {unitPrice == null ? 'Call for price' : formatCurrency(unitPrice)}
          </p>

          {/* SIZE */}
          {sizes.length > 0 && (
            <div className="mt-6">
              <p className="text-sm uppercase text-text-primary">
                <span className="font-semibold">Size:</span> {selectedSize}
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setColorQuery('');
                    }}
                    aria-pressed={selectedSize === size}
                    className={`rounded-lg border-2 px-4 py-3 text-sm font-semibold uppercase text-text-primary transition-colors ${
                      selectedSize === size ? 'border-primary-600' : 'border-[#CFC7B6] hover:border-[#6F6A5F]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* COLOR */}
          {hasColors && (
            <div className="mt-6">
              <p className="text-sm uppercase text-text-primary">
                <span className="font-semibold">Color:</span> {colorLabel}
                {selectedColor && !selectedColor.inStock && <span className="ml-2 font-semibold normal-case text-[#951F18]">Out of stock</span>}
              </p>

              {showColorGrid && colors.length >= 40 && (
                <input
                  type="text"
                  value={colorQuery}
                  onChange={(e) => setColorQuery(e.target.value)}
                  placeholder="Search color name or code"
                  aria-label="Search color name or code"
                  className="mt-3 w-full border-b-2 border-[#CFC7B6] bg-transparent py-2 text-base text-text-primary placeholder:text-[#9A9A9A] focus:border-primary-600 focus:outline-none"
                />
              )}

              {showColorGrid && (
                <div className="mt-3 grid grid-cols-8 gap-2.5 sm:grid-cols-10">
                  {visibleColors.map((color) => {
                    const active = selectedColorId === color.id;
                    const label = `${color.name || 'Color'}${color.code ? ` ${color.code}` : ''}${color.inStock ? '' : ' (out of stock)'}`;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColorId(color.id)}
                        title={label}
                        aria-label={label}
                        aria-pressed={active}
                        className={`relative aspect-square rounded-md border border-black/10 transition-transform ${
                          active ? 'ring-2 ring-primary-600 ring-offset-2' : 'hover:scale-105'
                        } ${color.inStock ? '' : 'opacity-70'}`}
                        style={{ backgroundColor: color.hex || '#DDD6C8' }}
                      >
                        {!color.inStock && (
                          <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface">
                              <Ban size={17} strokeWidth={2.6} className="text-red-600" />
                            </span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                  {visibleColors.length === 0 && <p className="col-span-full py-2 text-sm text-[#5E6673]">No color matches "{colorQuery}"</p>}
                </div>
              )}
            </div>
          )}

          {/* QUANTITY */}
          <div className="mt-7 flex items-center gap-6">
            <p className="text-sm font-semibold uppercase text-text-primary">Quantity:</p>
            <div className="flex h-14 w-28 items-stretch rounded-lg border-2 border-[#CFC7B6]">
              <input
                type="number"
                inputMode="numeric"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                aria-label="Quantity"
                className="w-full min-w-0 bg-transparent pl-4 text-base text-text-primary [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <div className="flex w-9 flex-col items-center justify-center">
                <button type="button" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity" className="flex h-1/2 w-full items-center justify-center text-text-primary active:bg-black/5">
                  <ChevronUp size={18} />
                </button>
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity" className="flex h-1/2 w-full items-center justify-center text-text-primary active:bg-black/5">
                  <ChevronDown size={18} />
                </button>
              </div>
            </div>
          </div>

          {message && (
            <div
              className={`mt-4 flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ${
                messageType === 'error' ? 'bg-[#F6E7E5] text-[#951F18]' : 'bg-success-light text-success'
              }`}
            >
              {messageType === 'error' ? <AlertCircle size={16} /> : <Check size={16} />}
              <span>{message}</span>
            </div>
          )}

          {/* ADD TO CART */}
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={outOfStock}
            className={`mt-5 w-full rounded-lg py-4 text-sm font-semibold uppercase tracking-wide transition-colors ${
              outOfStock ? 'cursor-not-allowed bg-[#CFC7B6] text-[#5E6673]' : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            {outOfStock ? 'Out of stock' : 'Add to cart'}
          </button>

          <div className="mt-6">
            <Accordion>
              <Accordion.Item title="Delivery & pickup">
                We deliver across Pakistan, or you can pick up your order directly from Bannu Road, Opposite Kotli Imam Hussain. Delivery is confirmed by phone after checkout.
              </Accordion.Item>
              <Accordion.Item title="Returns & exchanges">
                <div className="space-y-2">
                  <p>All sales are final. We do not accept standard returns or exchanges. However, if your item is defective or damaged, please contact us for support:</p>
                  <p>WhatsApp: +92 342 9085556</p>
                  <p>Email: fazalpainthardware@gmail.com</p>
                </div>
              </Accordion.Item>
              <Accordion.Item title="Why shop at Fazal Paint Hardware">
                Four floors of genuine Master, Berger, and Choice Paint plus hardware, trusted by D.I. Khan families and tradespeople since 1982.
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
