export async function getDishes() {
  const res = await fetch("https://anorkhulov.uz/api/dishes")

  if (!res.ok) {
    throw new Error("Ошибка при получении блюд")
  }

  const data = await res.json()
  console.log("API dishes:", data)

  return data
}