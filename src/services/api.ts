export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface QuoteResponse {
  quote: string;
  author: string;
}

// Fetch a motivational quote from an open API
export async function fetchMotivationalQuote(): Promise<QuoteResponse> {
  const response = await fetch('https://dummyjson.com/quotes/random');
  if (!response.ok) throw new Error('Falha ao buscar frase motivacional');
  const data = await response.json() as { quote: string; author: string };
  return { quote: data.quote, author: data.author };
}

// Fetch categories (product categories as task categories)
export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch('https://dummyjson.com/products/categories');
  if (!response.ok) throw new Error('Falha ao buscar categorias');
  const data = await response.json() as Array<{ name: string; slug: string }>;
  return data.slice(0, 10).map((c, i) => ({
    id: i + 1,
    name: c.name,
    slug: c.slug,
  }));
}
