import { revalidateTag } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";

/** Cache tag for everything the public site reads from the CMS. */
export const CONTENT_TAG = "cms-content";

function refresh(context: Record<string, unknown>) {
  if (context?.skipRevalidate) return;
  try {
    // Expire immediately so the next visit shows the edit.
    revalidateTag(CONTENT_TAG, { expire: 0 });
  } catch {
    // Not inside a request (e.g. seeding on startup): nothing cached to refresh.
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, context }) => {
  refresh(context);
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, context }) => {
  refresh(context);
  return doc;
};

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, context }) => {
  refresh(context);
  return doc;
};

export const contentHooks = {
  afterChange: [revalidateAfterChange],
  afterDelete: [revalidateAfterDelete],
};
