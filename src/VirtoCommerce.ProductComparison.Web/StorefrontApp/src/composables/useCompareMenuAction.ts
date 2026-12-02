import { useI18n } from "vue-i18n";
import { useCompareList } from "./useCompareList";
import type { ProductMenuActionContributionType } from "@vc-frontend/core";

/**
 * The compare item of a product row's ⋮ menu (`productMenu`), where the row has no room for the compare icon.
 * Same toggle as the icon: a product without a configuration is added or removed.
 */
export function useCompareMenuAction(): ProductMenuActionContributionType {
  const { t } = useI18n();
  const { findItem, add, remove } = useCompareList();

  return {
    icon: "compare",
    label: (product) =>
      findItem(product.id)
        ? t("product_comparison.add_to_compare.tooltips.remove")
        : t("product_comparison.add_to_compare.tooltips.add"),
    active: (product) => !!findItem(product.id),
    select: async (product) => {
      const item = findItem(product.id);
      if (item) {
        await remove(item, product.name);
      } else {
        await add(product);
      }
    },
  };
}
