import { getEffectiveStatus, type Order } from "./OrderContext";

const baseOrder: Order = {
  id: "1",
  date: "2026-01-01",
  placedAt: "2026-01-01T00:00:00.000Z",
  status: "placed",
  items: [],
  total: 0,
  shipping: { fullName: "", phone: "", address: "", city: "" },
  paymentMethod: "cod",
};

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

describe("getEffectiveStatus", () => {
  it("keeps a freshly placed order as placed", () => {
    const order = { ...baseOrder, placedAt: hoursAgo(1) };
    expect(getEffectiveStatus(order)).toBe("placed");
  });

  it("stays placed right up to the 24h boundary", () => {
    const order = { ...baseOrder, placedAt: hoursAgo(23.99) };
    expect(getEffectiveStatus(order)).toBe("placed");
  });

  it("flips to processing once 24h have elapsed", () => {
    const order = { ...baseOrder, placedAt: hoursAgo(24) };
    expect(getEffectiveStatus(order)).toBe("processing");
  });

  it("flips to processing well after 24h", () => {
    const order = { ...baseOrder, placedAt: hoursAgo(72) };
    expect(getEffectiveStatus(order)).toBe("processing");
  });

  it("never downgrades a status already past placed", () => {
    const shipped = { ...baseOrder, status: "shipped" as const, placedAt: hoursAgo(1000) };
    const delivered = { ...baseOrder, status: "delivered" as const, placedAt: hoursAgo(1) };
    expect(getEffectiveStatus(shipped)).toBe("shipped");
    expect(getEffectiveStatus(delivered)).toBe("delivered");
  });
});
