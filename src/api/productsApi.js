// искусственная задержка 300мс 
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Получение всего списка товаров
export async function getProducts() {
  await delay(300);
  
  // сетевой запрос к файлу в папке public
  const response = await fetch('/products.json');
  
  // Если файл не найден или сервер ответил ошибкой 
  if (!response.ok) {
    throw new Error('Не удалось загрузить каталог товаров');
  }
  
  // Превращаем ответ в рабочий массив объектов
  return await response.json();
}


// Получение одного товара по его ID (для страницы товара)
export async function getProductById(productId) {
  // Сначала получаем все товары через первую функцию
  const products = await getProducts();
  const product = products.find((item) => item.id === Number(productId));
  
  // Если ввести в адресную строку /catalog/999, вернется undefined 
  return product;
}