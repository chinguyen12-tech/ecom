import { products, categories } from "./mockData";

describe("mockData — product identity integrity", () => {
  it("has no duplicate product ids", () => {
    const ids = products.map((product) => product.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("has no duplicate product image URLs", () => {
    // A copy-pasted imageUrl across two different products is exactly the
    // class of bug that produces "wrong image for this product" symptoms —
    // catch it here instead of by eyeballing the list.
    const imageUrls = products.map((product) => product.imageUrl);
    const uniqueImageUrls = new Set(imageUrls);
    expect(uniqueImageUrls.size).toBe(imageUrls.length);
  });

  it("gives every product a non-empty name and image URL", () => {
    for (const product of products) {
      expect(product.name.trim().length).toBeGreaterThan(0);
      expect(product.imageUrl.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("mockData — category identity integrity", () => {
  it("has no duplicate category slugs", () => {
    const slugs = categories.map((category) => category.slug);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(slugs.length);
  });

  it("has no duplicate category image URLs", () => {
    const imageUrls = categories.map((category) => category.imageUrl);
    const uniqueImageUrls = new Set(imageUrls);
    expect(uniqueImageUrls.size).toBe(imageUrls.length);
  });
});
