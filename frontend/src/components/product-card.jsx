"use client";
import { ProductActions } from "./product-actions";
import { IntentLink as Link } from "./intent-link";
import { ProductPicture } from "./product-picture";
import { imageSrc } from "@/lib/product-images";
export { imageSrc } from "@/lib/product-images";
import { ProductPrice } from "./product-price";
import { Icon } from "./ui";
export function ProductCard({ product, priority = false, featured = false }) {
  const image = product.images[0];
  const available = product.is_active && product.available_quantity > 0;
  return (
    <article
      className={`product-card flex min-w-0 flex-col gap-2 rounded-xl border border-(--line) bg-(--surface) p-2.5${featured ? " featured-product" : ""}`}
    >
      <Link
        className="product-image relative grid h-[180px] w-full shrink-0 place-items-center overflow-hidden rounded-[10px] bg-(--surface) p-1"
        href={`/products/${product.id}`}
        aria-label={`Xem chi tiết ${product.name}`}
      >
        {image && imageSrc(image.url) ? (
          <ProductPicture product={product} priority={priority} />
        ) : (
          <Icon name="book" size={64} />
        )}
      </Link>
      <p className="product-category h-[18px] truncate text-xs leading-[18px] text-(--muted)">
        {product.category.name}
      </p>
      <h3 className="min-h-[63px] text-sm leading-[21px]">
        <Link
          className="line-clamp-3 font-[650] hover:text-(--action)"
          href={`/products/${product.id}`}
        >
          {product.name}
        </Link>
      </h3>
      <div className="product-bottom mt-0 flex min-h-[50px] items-start">
        <ProductPrice product={product} />
      </div>
      {product.sold_count !== undefined && product.sold_count > 0 && (
        <small className="sold-count">
          Đã bán {product.sold_count.toLocaleString("vi-VN")}
        </small>
      )}
      {!available && <span className="muted stock-label">Tạm hết hàng</span>}
      <ProductActions
        product={product}
        className="mt-auto -mx-2.5 w-[calc(100%+20px)] border-t border-(--line) p-2.5"
      />
    </article>
  );
}
