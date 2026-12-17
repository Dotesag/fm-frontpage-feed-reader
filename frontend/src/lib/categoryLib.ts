import { API_URL, HttpError, validateResult } from "./common";
import { Category } from "@/types/category";

type APICategory = {
  id: number;
  name: string;
  color: string;
  position: number;
};

function APICategoryToCategory(apiCategory: APICategory): Category {
  const category: Category = {
    id: apiCategory.id,
    name: apiCategory.name,
    color: apiCategory.color,
    position: apiCategory.position,
  };
  return category;
}

export async function createCategory(
  name: string,
  color: string,
  position: number,
) {
  const res = await fetch(`${API_URL}/categories/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, color, position }),
    credentials: "include",
  });

  const data = await validateResult<APICategory>(
    res,
    "Could not create category. Please check your details",
  );

  const category = APICategoryToCategory(data);

  return category;
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${API_URL}/categories/get`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  const data = await validateResult<APICategory[]>(
    res,
    "Could not load categories",
  );
  const categories = data.map(APICategoryToCategory);

  return categories;
}

export async function deleteCategory(category_id: number) {
  const res = await fetch(`${API_URL}/categories/delete/${category_id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  if (!res.ok) {
    throw new HttpError(res.status);
  }

  const data = await res.json();

  return data.ok;
}
