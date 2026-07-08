import { createAdminClient } from "../lib/supabase/admin";
import { products, categories } from "../lib/mockData";

async function main() {
  const supabase = createAdminClient();

  const { error: categoriesError } = await supabase.from("categories").upsert(
    categories.map((c) => ({ slug: c.slug, name: c.name, image_url: c.imageUrl }))
  );
  if (categoriesError) throw categoriesError;
  console.log(`Seeded ${categories.length} categories.`);

  const { error: productsError } = await supabase.from("products").upsert(
    products.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      price: p.price,
      original_price: p.originalPrice ?? null,
      image_url: p.imageUrl,
      badge: p.badge ?? null,
      category: p.category,
      in_stock: p.inStock,
    }))
  );
  if (productsError) throw productsError;
  console.log(`Seeded ${products.length} products.`);

  // auth.users can't be inserted via plain SQL/insert — must go through the
  // Admin API, which is exactly what the service-role client's auth.admin exposes.
  const { data: created, error: userError } = await supabase.auth.admin.createUser({
    email: "jane.doe@example.com",
    password: "1234567",
    email_confirm: true,
    user_metadata: {
      name: "Jane Doe",
      phone: "0912 345 678",
      address: "45 Nguyen Hue, District 1, Ho Chi Minh City",
    },
  });
  if (userError && !userError.message.includes("already been registered")) {
    throw userError;
  }
  console.log("Test account ready:", created?.user?.id ?? "(already existed)");

  console.log("Seed complete.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
