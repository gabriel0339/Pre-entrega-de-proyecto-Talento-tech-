import fetch from 'node-fetch';

const BASE_URL = 'https://fakestoreapi.com';

const [, , method, endpoint, ...args] = process.argv;

async function main() {
  if (!method || !endpoint) {
    console.log('Use: npm run start -GET|POST|DELETE  - endpoints - parametros');
    return;
  }

  try {
    if (method === 'GET') {
      if (endpoint === 'products') {
        const res = await fetch(`${BASE_URL}/products`);
        const data = await res.json();
        console.log(data);
      } else if (endpoint.startsWith('products/')) {
        const productId = endpoint.split('/')[1];
        const res = await fetch(`${BASE_URL}/products/${productId}`);
        const data = await res.json();
        console.log(data);
      } else {
        console.log('GET no valido');
      }
    }

    else if (method === 'POST') {
      if (endpoint === 'products') {
        const [title, price, category] = args;
        if (!title || !price || !category) {
          console.log('faltan argumentos');
          return;
        }

        const body = {
          title,
          price: parseFloat(price),
          description: 'producto generado desde consola',
          category
        };

        const res = await fetch(`${BASE_URL}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });

        const data = await res.json();
        console.log('producto creado:', data);
      } else {
        console.log('POST no valido');
      }
    }

    else if (method === 'DELETE') {
      if (endpoint.startsWith('products/')) {
        const productId = endpoint.split('/')[1];
        const res = await fetch(`${BASE_URL}/products/${productId}`, {
          method: 'DELETE'
        });

        const data = await res.json();
        console.log('producto eliminado:', data);
      } else {
        console.log('DELETE no valido');
      }
    }

    else {
      console.log(`Metodo ${method} no soportado`);
    }
  } catch (error) {
    console.error('error al realizar la operacion', error.message);
  }
}

main();
